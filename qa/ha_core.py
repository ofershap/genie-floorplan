"""Try the real Core WebSocket with synthetic homes on loopback only."""
import asyncio
from importlib.metadata import version
import json
from pathlib import Path
import shutil
import socket
import tempfile

from aiohttp import ClientSession, ClientTimeout, WSMsgType
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER
from homeassistant import loader
from homeassistant.bootstrap import async_from_config_dict
from homeassistant.core import HomeAssistant

ROOT = Path(__file__).resolve().parent.parent


from write_synthetic_home import fixture

async def recv(ws):
    return await asyncio.wait_for(ws.receive_json(), 8)


async def request(session, base, token, home_id, operation='get_home', **extra):
    async with session.ws_connect(f'{base}/api/websocket') as ws:
        assert (await recv(ws))['type'] == 'auth_required'
        if token is not None:
            await ws.send_json({'type': 'auth', 'access_token': token})
            assert (await recv(ws))['type'] == 'auth_ok'
        await ws.send_json({'id': 1, 'type': 'genie_floorplan/'+operation, 'home_id': home_id, **extra})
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
    (homes / 'invalid.json').write_text('not JSON')
    (homes / 'large.json').write_bytes(b' ' * (12 * 1024 * 1024 + 1))
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    h = HomeAssistant(directory)
    loader.async_setup(h)
    h.config.skip_pip = True
    cfg = {'http': {'server_host': '127.0.0.1', 'server_port': port, 'ip_ban_enabled': False}, 'genie_floorplan': {}}
    assert await async_from_config_dict(cfg, h) is h
    assert 'genie_floorplan' in h.config.components
    admin = await h.auth.async_create_user('Synthetic admin', group_ids=[GROUP_ID_ADMIN])
    normal = await h.auth.async_create_user('Synthetic member', group_ids=[GROUP_ID_USER])
    assert admin.is_admin and not normal.is_admin

    async def token(user):
        refresh = await h.auth.async_create_refresh_token(user, client_id='http://127.0.0.1/')
        return h.auth.async_create_access_token(refresh)

    a, n = await token(admin), await token(normal)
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
            for bad in ('missing', 'link', 'large', 'invalid'):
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
            assert missing['result']=={'home':None,'revision':None}
            for operation,extra in [('get_editable',{}),('save_home',{'home':payload,'revision':None})]:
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
            assert found['result']=={'home':payload,'revision':revision}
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
            assert not list(homes.glob('.genie-write-*'))
            print('Editor: real admin read/write, signed-out and member denial, invalid image denial, durable exact readback, concurrent conflict and private file mode')
        print(f'HA Core {version("homeassistant")}: loopback admin data; member and pre-auth denial; no static URL; invalid IDs, symlink, malformed and oversized fail closed; new connection retrieves correct data')
    finally:
        await h.async_stop(force=True)


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(prefix='genie-core-fixture-') as temp:
        asyncio.run(run(temp))
