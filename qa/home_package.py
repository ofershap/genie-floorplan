"""Offline package schema, validator, and storage round-trip checks."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from jsonschema import Draft202012Validator
from write_synthetic_home import fixture, shutter_fixture

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location('genie_storage', ROOT / 'custom_components/genie_floorplan/storage.py')
storage = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(storage)


class PackageTest(unittest.TestCase):
    def test_schema_and_legacy(self):
        schema=json.loads((ROOT/'docs/schema/home-package.schema.json').read_text())
        Draft202012Validator.check_schema(schema)
        for package in (fixture(), shutter_fixture()):
            Draft202012Validator(schema).validate(package)
            storage.validate_editable_home(package)

    def test_portable_package_keeps_target_authority(self):
        package=shutter_fixture()
        with tempfile.TemporaryDirectory() as tmp:
            revision=storage.save_home(tmp,'new-map',package,None)
            self.assertEqual(storage.read_home(tmp,'new-map'),(package,revision,[]))
            granted=storage.save_viewers(tmp,'new-map',['a'*32],revision)
            with self.assertRaises(storage.Conflict):
                storage.save_home(tmp,'new-map',fixture(),revision)
            persisted,_,ids=storage.read_home(tmp,'new-map')
            self.assertEqual(persisted,package)
            self.assertEqual(ids,['a'*32])
            self.assertNotIn('viewer_ids',persisted)
            now=storage.save_home(tmp,'new-map',fixture(),granted)
            self.assertEqual(storage.read_home(tmp,'new-map'),(fixture(),now,['a'*32]))

    def test_rejects_invalid_packages(self):
        package=shutter_fixture()
        for reason in ('extra','wrong-domain','unknown-id','out-of-bounds','duplicate','broken-image','non-raster','mask-missing','too-large'):
            p=copy.deepcopy(package)
            first=p['scene']['floors'][0]; first_asset=next(iter(p['assets']))
            if reason=='extra': p['viewer_ids']=['a'*32]
            elif reason=='wrong-domain': p['bindings']['shutters']['west-shutter']='light.fixture'
            elif reason=='unknown-id': p['bindings']['shutters']['unbound']='cover.fixture_west'
            elif reason=='out-of-bounds': first['shutters'][0]['x']=99
            elif reason=='duplicate': first['shutters'][1]['id']=first['shutters'][0]['id']
            elif reason=='broken-image': p['assets'][first_asset]='data:image/png;base64,AAAA'
            elif reason=='non-raster': p['assets'][first_asset]='not-an-inline-raster'
            elif reason=='mask-missing': del p['assets'][first['rooms'][0]['maskAsset']]
            elif reason=='too-large': p['assets'][first_asset]='a'*(storage.MAX_EDIT_BYTES+1)
            with self.subTest(reason=reason), self.assertRaises(ValueError):
                storage.validate_editable_home(p)

    def test_legacy_scene_and_script_metadata(self):
        package = shutter_fixture()
        entries = ['scene.legacy', {'entity': 'script.example', 'name': 'שם לדוגמה', 'icon': 'light'}]
        package['bindings']['scenes'] = {'main': entries}
        schema = json.loads((ROOT / 'docs/schema/home-package.schema.json').read_text())
        Draft202012Validator(schema).validate(package)
        with tempfile.TemporaryDirectory() as tmp:
            revision = storage.save_home(tmp, 'mixed-shortcuts', package, None)
            self.assertEqual(storage.read_home(tmp, 'mixed-shortcuts'), (package, revision, []))
        for invalid in [dict(entity='lock.fixture'), dict(entity='script.example'),
                        dict(entity='script.invalid', icon='<svg>'), dict(entity='script.invalid', name=' '),
                        dict(entity='script.invalid', service='reload'), dict(icon='script')]:
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                storage.validate_editable_home({**package, 'bindings': {**package['bindings'], 'scenes': {'main': [*entries, invalid]}}})

    def test_cli(self):
        with tempfile.TemporaryDirectory() as tmp:
            package=Path(tmp)/'fixture.home.json'
            cmd=[sys.executable,str(ROOT/'scripts/validate-home-package.py'),str(package)]
            package.write_text(json.dumps(shutter_fixture()))
            ok=subprocess.run(cmd,capture_output=True,text=True,check=True)
            self.assertIn('Nothing was uploaded',ok.stdout)
            package.write_text('{"scene":{},"scene":{},"bindings":{},"assets":{}}')
            bad=subprocess.run(cmd,capture_output=True,text=True,check=False)
            self.assertEqual(bad.returncode,1)
            self.assertIn('Duplicate JSON property',bad.stderr)
            self.assertNotIn(str(package),bad.stderr)


if __name__=='__main__':
    unittest.main()
