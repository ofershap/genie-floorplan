"""Offline structural checks for the single-integration HACS candidate."""
from pathlib import Path
import hashlib
import json
import re
from PIL import Image

root=Path(__file__).resolve().parents[1]
components=root/'custom_components'
packages=[p.name for p in components.iterdir() if p.is_dir() and not p.name.startswith('.')]
assert packages==['genie_floorplan'], packages
folder=components/packages[0]
metadata=json.loads((root/'hacs.json').read_text())
manifest=json.loads((folder/'manifest.json').read_text())
assert metadata.get('name')=='Genie Floorplan' and re.fullmatch(r'\d+\.\d+\.\d+',metadata['homeassistant'])
assert {'domain','documentation','issue_tracker','codeowners','name','version'}<=manifest.keys()
assert manifest['domain']==folder.name and manifest['name']==metadata['name']
assert all(manifest[k].startswith('https://github.com/') for k in ['documentation','issue_tracker'])
assert {'http','websocket_api'}<=set(manifest['dependencies'])
expected={'__init__.py','storage.py','manifest.json','card.js','brand/icon.png'}
actual={p.relative_to(folder).as_posix() for p in folder.rglob('*') if p.is_file() and '__pycache__' not in p.parts}
assert actual==expected,(actual-expected,expected-actual)
assert not any((folder/name).is_symlink() for name in expected)
with Image.open(folder/'brand/icon.png') as image:
    assert image.format=='PNG' and image.size==(256,256) and not image.info
    image.verify()
card=(folder/'card.js').read_bytes()
assert card==(root/'dist/genie-floorplan.js').read_bytes()
assert not any(mark in card for mark in (b'const fixture=',b'genie-demo-',b'data:image/webp;base64,',b'const EXAMPLE='))
print('Eligible integration layout, no house data; card sha256:',hashlib.sha256(card).hexdigest())
