"""Launch a disposable HA dashboard for browser testing, bound only to loopback."""
import asyncio
import json
import logging
import os
from pathlib import Path
import shutil
import socket
import tempfile

from homeassistant import loader
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER
from homeassistant.bootstrap import async_from_config_dict
from homeassistant.core import HomeAssistant
from homeassistant.const import EVENT_CALL_SERVICE
from write_synthetic_home import fixture, shutter_fixture
from ha_cover_fixture import add_fixture_covers

ROOT = Path(__file__).resolve().parent.parent


async def run(directory):
    path = Path(directory)
    shutil.copytree(ROOT / 'custom_components', path / 'custom_components', ignore=shutil.ignore_patterns('__pycache__'))
    homes = path / 'genie_floorplan' / 'homes'
    homes.mkdir(parents=True)
    data = fixture()
    data['bindings']['devices'] = {'lounge': ['lock.fixture', 'sensor.fixture']}
    (homes / 'example.json').write_text(json.dumps(data))
    import_path = path / 'fictional-package.home.json'
    import_path.write_text(json.dumps(shutter_fixture(), ensure_ascii=False))
    (path / '.storage').mkdir()
    (path / '.storage' / 'onboarding').write_text(json.dumps({
        'version': 4, 'minor_version': 1, 'key': 'onboarding',
        'data': {'done': ['user', 'core_config', 'integration', 'analytics']},
    }))
    (path / 'dashboard.yaml').write_text('''views:
  - title: Synthetic Genie test
    path: proof
    type: panel
    cards:
      - type: custom:genie-floorplan
        home: example
        language: en
  - title: Viewer permissions
    path: permissions
    type: panel
    cards:
      - type: custom:genie-floorplan-editor
        home: example
        language: en
  - title: Synthetic editor
    path: editor
    type: panel
    cards:
      - type: custom:genie-floorplan-editor
        home: edited-fixture
        language: en
  - title: Edited reader
    path: readback
    type: panel
    cards:
      - type: custom:genie-floorplan
        home: edited-fixture
        language: en
  - title: New private import
    path: import-package
    type: panel
    cards:
      - type: custom:genie-floorplan-editor
        home: imported-fixture
        language: he
  - title: Imported floorplan reader
    path: imported-reader
    type: panel
    cards:
      - type: custom:genie-floorplan
        home: imported-fixture
        language: en
''')
    kiosk = os.getenv('GENIE_KIOSK_JS')
    if kiosk:
        (path / 'www').mkdir()
        shutil.copyfile(kiosk, path / 'www' / 'kiosk-mode.js')
        dashboard = path / 'dashboard.yaml'
        dashboard.write_text('kiosk_mode:\n  non_admin_settings:\n    hide_header: true\n    hide_sidebar: true\n' + dashboard.read_text())
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    h = HomeAssistant(directory)
    loader.async_setup(h)
    h.config.skip_pip = True
    cfg = {'http': {'server_host': '127.0.0.1', 'server_port': port, 'ip_ban_enabled': False},
           'genie_floorplan': {}, 'cover': {}, 'frontend': {}, 'recorder': {}, 'lovelace': {'resource_mode': 'yaml',
               'resources': [{'url': '/genie-floorplan/card.js', 'type':'module'}],
               'dashboards': {'synthetic-fixture': {'mode': 'yaml', 'title':'Synthetic fixture',
                                                   'filename': 'dashboard.yaml','require_admin':False}}}}
    if kiosk:
        cfg['lovelace']['resources'].append({'url':'/local/kiosk-mode.js','type':'module'})
    try:
        assert await async_from_config_dict(cfg, h) is h
        assert {'frontend', 'genie_floorplan'} <= h.config.components
        admin = await h.auth.async_create_user('Synthetic admin', group_ids=[GROUP_ID_ADMIN])
        member = await h.auth.async_create_user('Synthetic permitted member', group_ids=[GROUP_ID_USER])
        denied = await h.auth.async_create_user('Synthetic denied member', group_ids=[GROUP_ID_USER])
        h.states.async_set('lock.fixture', 'locked', {'friendly_name': 'Synthetic entry lock', 'supported_features': 0})
        h.states.async_set('light.fixture', 'on', {'friendly_name': 'Synthetic light', 'brightness': 180, 'supported_color_modes': ['brightness']})
        h.states.async_set('sensor.fixture', '21', {'friendly_name': 'Synthetic sensor', 'unit_of_measurement': '°C'})
        light_toggles = []
        async def toggle_fixture_light(call):
            assert call.data['entity_id'] == 'light.fixture'
            prev = h.states.get('light.fixture')
            light_toggles.append(prev.state)
            h.states.async_set('light.fixture', 'off' if prev.state == 'on' else 'on', prev.attributes)
        h.services.async_register('light', 'toggle', toggle_fixture_light)
        h.states.async_set('light.fixture_probe', 'off', {'friendly_name': 'Synthetic inventory test light'})
        probe_actions = []
        async def fixture_probe(call):
            assert call.data['entity_id'] == 'light.fixture_probe'
            probe_actions.append(call.service)
            h.states.async_set('light.fixture_probe', 'on' if call.service == 'turn_on' else 'off', {'friendly_name': 'Synthetic inventory test light'})
        h.services.async_register('light', 'turn_on', fixture_probe)
        h.services.async_register('light', 'turn_off', fixture_probe)
        await add_fixture_covers(h)
        cover_actions = []
        h.bus.async_listen(EVENT_CALL_SERVICE, lambda event: cover_actions.append(event.data['service']) if event.data.get('domain') == 'cover' else None)
        await h.async_start()
        await h.async_block_till_done()
        base = f'http://127.0.0.1:{port}'
        async def token(user):
            refresh = await h.auth.async_create_refresh_token(user, client_id=base+'/')
            return {'access_token': h.auth.async_create_access_token(refresh), 'refresh_token': refresh.token}
        args = {'base': base, 'import_path': str(import_path), 'admin': await token(admin), 'member': await token(member), 'denied': await token(denied), 'kiosk': bool(kiosk)}
        runner = await asyncio.create_subprocess_exec('node', str(ROOT / 'qa/ha_frontend.cjs'), stdin=asyncio.subprocess.PIPE)
        await asyncio.wait_for(runner.communicate(json.dumps(args).encode()), timeout=120)
        if runner.returncode:
            raise SystemExit(runner.returncode)
        assert light_toggles == ['on', 'off']
        assert probe_actions == ['turn_on', 'turn_off']
        assert cover_actions == ['close_cover', 'open_cover', 'stop_cover', 'set_cover_position'], cover_actions
        shared=json.loads((homes/'example.json').read_text());assert shared['viewer_ids']==[member.id]
        saved=json.loads((homes/'edited-fixture.json').read_text())
        assert saved['scene']['floors'][0]['rooms'][0]['name']=='Fictional room from HA editor'
        assert saved['bindings']['lights']['room-1']=='light.fixture'
        imported=json.loads((homes/'imported-fixture.json').read_text())
        assert imported['bindings']['shutters']==shutter_fixture()['bindings']['shutters']
        assert 'viewer_ids' not in imported
    finally:
        await h.async_stop(force=True)


if __name__ == '__main__':
    logging.basicConfig(level=logging.WARNING)
    with tempfile.TemporaryDirectory(prefix='genie-ha-ui-fixture-') as temp:
        asyncio.run(run(temp))
