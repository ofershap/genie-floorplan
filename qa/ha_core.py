"""Try the real Core WebSocket with synthetic homes on loopback only."""
import asyncio
from importlib.metadata import version
import json
from pathlib import Path
import shutil
import socket
import tempfile

from aiohttp import ClientSession, ClientTimeout, WSMsgType
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_READ_ONLY, GROUP_ID_USER
from homeassistant import loader
from homeassistant.bootstrap import async_from_config_dict
from homeassistant.components.light import ColorMode, LightEntity
from homeassistant.components.light.const import DATA_COMPONENT
from homeassistant.core import HomeAssistant

class FixtureLight(LightEntity):
    _attr_name = 'Fixture'
    _attr_supported_color_modes = {ColorMode.ONOFF}
    _attr_color_mode = ColorMode.ONOFF
    _attr_is_on = False
    _attr_should_poll = False

    async def async_turn_on(self, **kwargs):
        self._attr_is_on = True
        self.async_write_ha_state()

    async def async_turn_off(self, **kwargs):
        self._attr_is_on = False
        self.async_write_ha_state()


ROOT = Path(__file__).resolve().parent.parent


from write_synthetic_home import fixture, shutter_fixture
from ha_cover_fixture import add_fixture_covers

async def recv(ws):
    return await asyncio.wait_for(ws.receive_json(), 8)


async def request(session, base, token, home_id, operation='get_home', **extra):
    async with session.ws_connect(f'{base}/api/websocket') as ws:
        assert (await recv(ws))['type'] == 'auth_required'
        if token is not None:
            await ws.send_json({'type': 'auth', 'access_token': token})
            assert (await recv(ws))['type'] == 'auth_ok'
        await ws.send_json({'id': 1, 'type': 'genie_floorplan/'+operation, 'home_id': home_id, **extra} if home_id is not None else {'id': 1, 'type': operation, **extra})
        frame = await asyncio.wait_for(ws.receive(),8)
        return frame.json() if frame.type == WSMsgType.TEXT else {'type': 'connection_closed'}


async def run(directory):
    path = Path(directory)
    shutil.copytree(ROOT / 'custom_components', path / 'custom_components', ignore=shutil.ignore_patterns('__pycache__'))
    homes = path / 'genie_floorplan' / 'homes'
    homes.mkdir(parents=True)
    payload = fixture()
    synthetic = homes / 'example.json'
    synthetic.write_text(json.dumps(payload))
    (homes / 'link.json').symlink_to(synthetic)
    (homes / 'other.json').write_text(json.dumps(payload))
    (homes / 'bad-acl.json').write_text(json.dumps({**payload, 'viewer_ids': 'invalid'}))
    (homes / 'invalid.json').write_text('not JSON')
    (homes / 'large.json').write_bytes(b' ' * (12 * 1024 * 1024 + 1))
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    h = HomeAssistant(directory)
    loader.async_setup(h)
    h.config.skip_pip = True
    cfg = {'http': {'server_host': '127.0.0.1', 'server_port': port, 'ip_ban_enabled': False}, 'genie_floorplan': {}, 'light': {}, 'cover': {},
           'script': {'fixture': {'alias': 'Fictional script', 'sequence': [{'action': 'light.turn_on', 'target': {'entity_id': 'light.fixture'}}]}}}
    assert await async_from_config_dict(cfg, h) is h
    assert 'genie_floorplan' in h.config.components
    admin = await h.auth.async_create_user('Synthetic admin', group_ids=[GROUP_ID_ADMIN])
    normal = await h.auth.async_create_user('Synthetic member', group_ids=[GROUP_ID_USER])
    denied_user = await h.auth.async_create_user('Synthetic denied', group_ids=[GROUP_ID_USER])
    readonly = await h.auth.async_create_user('Synthetic readonly', group_ids=[GROUP_ID_READ_ONLY])
    restricted = await h.auth.async_create_user('Synthetic restricted', group_ids=[])
    await h.data[DATA_COMPONENT].async_add_entities([FixtureLight()])
    await add_fixture_covers(h)
    assert admin.is_admin and not normal.is_admin

    async def token(user):
        refresh = await h.auth.async_create_refresh_token(user, client_id='http://127.0.0.1/')
        return h.auth.async_create_access_token(refresh)

    a, n, d, ro, limited = [await token(u) for u in (admin, normal, denied_user, readonly, restricted)]
    try:
        await h.async_start()
        await h.async_block_till_done()
        base = f'http://127.0.0.1:{port}'
        async with ClientSession(timeout=ClientTimeout(total=12)) as session:
            approved = await request(session, base, a, 'example')
            assert approved['success'] and approved['result'] == payload
            regular = await request(session, base, n, 'example')
            assert not regular['success'] and regular['error']['code'] == 'unauthorized' and 'result' not in regular
            signed_out = await request(session, base, None, 'example')
            assert signed_out['type'] == 'auth_invalid' and 'result' not in signed_out
            for bad in ('missing', 'link', 'large', 'invalid', 'bad-acl'):
                r = await request(session, base, a, bad)
                assert not r['success'] and r['error']['code'] == 'home_unavailable' and 'result' not in r, r
            unsafe_id = await request(session, base, a, '../example')
            assert not unsafe_id['success'] and 'result' not in unsafe_id
            async with session.get(f'{base}/genie-floorplan/card.js') as response:
                assert response.status==200
                assert await response.read()==(ROOT/'dist/genie-floorplan.js').read_bytes()
            for url in ('/local/example.json', '/genie_floorplan/homes/example.json', '/genie-floorplan/example.json'):
                async with session.get(f'{base}{url}') as response:
                    assert response.status == 404
            again = await request(session, base, a, 'example')
            assert again['success'] and again['result'] == payload
            missing = await request(session, base, a, 'editor-fixture', 'get_editable')
            assert missing['result']['home'] is None and missing['result']['revision'] is None and missing['result']['viewer_ids']==[]
            assert {x['id'] for x in missing['result']['viewer_options']} == {u.id for u in (normal, denied_user, readonly, restricted)}
            for operation,extra in [('get_editable',{}),('save_home',{'home':payload,'revision':None}),('save_viewers',{'viewer_ids':[normal.id],'revision':None})]:
                denied=await request(session,base,n,'editor-fixture',operation,**extra)
                assert not denied['success'] and denied['error']['code']=='unauthorized'
                anonymous=await request(session,base,None,'editor-fixture',operation,**extra)
                assert anonymous['type'] in {'auth_invalid','connection_closed'}
            assert not (homes/'editor-fixture.json').exists()
            first=await request(session,base,a,'editor-fixture','save_home',home=payload,revision=None)
            assert first['success'],first
            revision=first['result']['revision']
            assert ((homes/'editor-fixture.json').stat().st_mode & 0o777)==0o600
            found=await request(session,base,a,'editor-fixture','get_editable')
            assert found['result']['home']==payload and found['result']['revision']==revision and found['result']['viewer_ids']==[]
            assert (await request(session,base,a,'editor-fixture'))['result']==payload
            stale=await request(session,base,a,'editor-fixture','save_home',home=payload,revision=None)
            assert not stale['success'] and stale['error']['code']=='revision_conflict'
            # Even an admin must submit a valid bounded raster package.
            asset=next(iter(payload['assets']))
            broken={**payload,'assets':{**payload['assets'],asset:'data:image/png;base64,AAAA'}}
            reject=await request(session,base,a,'editor-fixture','save_home',home=broken,revision=revision)
            assert not reject['success'] and reject['error']['code']=='home_not_saved'
            altered=json.loads(json.dumps(payload));altered['scene']['floors'][0]['label']='Fictional updated floor'
            race=await asyncio.gather(*[request(session,base,a,'editor-fixture','save_home',home=altered,revision=revision) for _ in range(2)])
            assert sum(r['success'] for r in race)==1 and any(r.get('error',{}).get('code')=='revision_conflict' for r in race)
            assert (await request(session,base,a,'editor-fixture'))['result']==altered
            initial = (await request(session, base, a, 'example', 'get_editable'))['result']
            for ids in (['f'*32], [admin.id], [normal.id,normal.id], ['bad'], [None]):
                bad = await request(session, base, a, 'example', 'save_viewers', revision=initial['revision'], viewer_ids=ids)
                assert not bad['success'] and bad['error']['code']=='invalid_viewers' and 'result' not in bad
            grant = await request(session, base, a, 'example', 'save_viewers', revision=initial['revision'], viewer_ids=[normal.id,readonly.id,restricted.id])
            assert grant['success'], grant
            grant_revision = grant['result']['revision']
            assert ((homes/'example.json').stat().st_mode & 0o777)==0o600
            for who in (a,n,ro):
                can_view=await request(session,base,who,'example')
                assert can_view['result']==payload and 'viewer_ids' not in can_view['result']
            less=await request(session,base,limited,'example')
            assert less['success'] and less['result']['assets']==payload['assets'] and less['result']['bindings']=={'lights':{}}
            for home in ('example','missing','bad-acl'):
                denied=await request(session,base,d,home)
                assert denied==regular and 'result' not in denied
            assert (await request(session,base,n,'other'))==regular
            for endpoint,params in [('get_editable',{}),('save_home',{'home':payload,'revision':grant_revision}),('save_viewers',{'viewer_ids':[denied_user.id],'revision':grant_revision})]:
                result=await request(session,base,n,'example',endpoint,**params)
                assert not result['success'] and result['error']['code']=='unauthorized' and 'result' not in result
            assert (await request(session,base,ro,'example','get_editable'))['error']['code']=='unauthorized'
            assert h.states.is_state('light.fixture','off')
            action={'domain':'light','service':'turn_on','service_data':{'entity_id':'light.fixture'}}
            no_control=await request(session,base,ro,None,'call_service',**action)
            assert not no_control['success'] and h.states.is_state('light.fixture','off'), no_control
            control=await request(session,base,n,None,'call_service',**action)
            assert control['success'] and h.states.is_state('light.fixture','on'), control
            stale_change=await request(session,base,a,'example','save_home',home=payload,revision=initial['revision'])
            assert stale_change['error']['code']=='revision_conflict'
            normal_save=await request(session,base,a,'example','save_home',home=altered,revision=grant_revision)
            assert normal_save['success'] and (await request(session,base,n,'example'))['result']==altered
            stale_acl=await request(session,base,a,'example','save_viewers',revision=grant_revision,viewer_ids=[])
            assert stale_acl['error']['code']=='revision_conflict'
            revoke=await request(session,base,a,'example','save_viewers',revision=normal_save['result']['revision'],viewer_ids=[])
            assert revoke['success'] and (await request(session,base,n,'example'))==regular
            assert (await request(session,base,a,'example'))['result']==altered
            assert 'viewer_ids' not in json.loads((homes/'example.json').read_bytes())
            print('Per-map ACL: legacy deny, stable-ID grants for one map, no denial payload, no reader ACL metadata, entity read policy, native HA read-only vs member control, admin-only ACL, stale write protection, content save preserves grants, revocation')
            # Portable imports use the exact same endpoint and cannot carry ACLs.
            multi=shutter_fixture()
            floor=multi['scene']['floors'][0]
            floor['sourceSize']=[1536,1024]
            floor['placements']=[{'id':'placed-light','name':'Fictional lamp','x':42,'y':42,'effect':[48,48],'kind':'light','icon':'light'}]
            floor['shutters'][0].update(endpoints=[[25,30],[45,24]],control=[21,32],icon='shade')
            multi['bindings']['placements']={'placed-light':'light.fixture'}
            multi['bindings']['scenes']={floor['id']:['scene.fixture',{'entity':'script.fixture','name':'Fictional script','icon':'light'}]}
            imported=await request(session,base,a,'imported','save_home',home=multi,revision=None)
            assert imported['success'],imported
            added=await request(session,base,a,'imported','get_editable')
            assert added['result']['home']==multi and added['result']['viewer_ids']==[]
            assert (await request(session,base,n,'imported'))==regular
            old=added['result']['revision']
            supplied_acl=await request(session,base,a,'imported','save_home',home={**multi,'viewer_ids':[denied_user.id]},revision=old)
            assert not supplied_acl['success'] and supplied_acl['error']['code']=='home_not_saved'
            published=await request(session,base,a,'imported','save_viewers',revision=old,viewer_ids=[normal.id,readonly.id,restricted.id])
            assert published['success']
            reader=await request(session,base,n,'imported');assert reader['result']==multi
            limited_reader=await request(session,base,limited,'imported')
            assert limited_reader['result']['bindings']['shutters']=={} and limited_reader['result']['bindings']['placements']=={}
            assert limited_reader['result']['bindings']['scenes']=={floor['id']:[]}
            assert limited_reader['result']['scene']==multi['scene']   # Geometry remains visible; inaccessible entity IDs do not.
            print('Visual editor: source dimensions, two-ended shutter, and independent placement round-trip; restricted reader receives no placed entity ID')
            h.states.async_set('light.fixture', 'off')
            script_call={'floor_id':floor['id'],'entity_id':'script.fixture'}
            no_script=await request(session,base,ro,'imported','run_script',**script_call)
            assert not no_script['success'] and h.states.is_state('light.fixture','off'),no_script
            no_view=await request(session,base,d,'imported','run_script',**script_call)
            assert not no_view['success'] and no_view['error']['code']=='unauthorized'
            wrong_floor=await request(session,base,n,'imported','run_script',**{**script_call,'floor_id':'upper'})
            assert not wrong_floor['success'] and wrong_floor['error']['code']=='unauthorized'
            yes_script=await request(session,base,n,'imported','run_script',**script_call)
            await h.async_block_till_done()
            assert yes_script['success'] and h.states.is_state('light.fixture','on'),yes_script
            print('Shortcut permissions: server-side read-only and missing-map-grant script refusal, member script success, restricted metadata filtering')
            cover_action={'domain':'cover','service':'open_cover','service_data':{'entity_id':'cover.fixture_west'}}
            assert h.states.is_state('cover.fixture_west','closed')
            no_cover=await request(session,base,ro,None,'call_service',**cover_action)
            assert not no_cover['success'] and h.states.is_state('cover.fixture_west','closed')
            yes_cover=await request(session,base,n,None,'call_service',**cover_action)
            assert yes_cover['success'] and h.states.is_state('cover.fixture_west','open')
            assert h.states.get('cover.fixture_east').attributes['current_position']==100
            replaced=await request(session,base,a,'imported','save_home',home=fixture(),revision=published['result']['revision'])
            assert replaced['success'] and (await request(session,base,n,'imported'))['result']==fixture()
            print('Portable JSON: fresh target admin-only, no ACL import, filtered shutter bindings, native cover permission enforcement, and target viewers retained on replacement')
            assert not list(homes.glob('.genie-write-*'))
            print('Editor: real admin read/write, signed-out and member denial, invalid image denial, durable exact readback, concurrent conflict and private file mode')
        print(f'HA Core {version("homeassistant")}: loopback admin data; member and pre-auth denial; no static URL; invalid IDs, symlink, malformed and oversized fail closed; new connection retrieves correct data')
    finally:
        await h.async_stop(force=True)


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(prefix='genie-core-fixture-') as temp:
        asyncio.run(run(temp))
