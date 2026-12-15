#!/usr/bin/env python3
"""Validate a local Genie Floorplan JSON file without Home Assistant or a network."""
import argparse
import importlib.util
import json
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('Duplicate JSON property')
        result[key] = value
    return result


def reject_constant(_):
    raise ValueError('Non-finite JSON number')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('package', type=Path, help='Path to a private JSON file')
    args = parser.parse_args()
    spec = importlib.util.spec_from_file_location('genie_package_storage', ROOT / 'custom_components/genie_floorplan/storage.py')
    storage = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(storage)
    except ModuleNotFoundError:
        print('Validator dependency missing. Install Pillow in your local Python environment.', file=sys.stderr)
        return 2
    try:
        with args.package.open('rb') as file:
            raw = file.read(storage.MAX_EDIT_BYTES + 1)
        if len(raw) > storage.MAX_EDIT_BYTES:
            raise ValueError('Home package too large (3.6 MB limit)')
        package = json.loads(raw.decode('utf-8-sig'), object_pairs_hook=unique_object, parse_constant=reject_constant)
        storage.validate_editable_home(package)
    except OSError:
        print('Invalid package: unable to open or decode the local file.', file=sys.stderr)
        return 1
    except (json.JSONDecodeError, UnicodeError, RecursionError, TypeError):
        print('Invalid package: expected a UTF-8 Genie Floorplan JSON object.', file=sys.stderr)
        return 1
    except ValueError as error:
        # No source data, entity IDs or file path in diagnostics.
        text = str(error)
        if not text.startswith(('Invalid ', 'Duplicate ', 'Non-finite ', 'Home package ', 'Image dimensions ')):
            text = 'Malformed JSON or raster data'
        print(f'Invalid package: {text}.', file=sys.stderr)
        return 1
    print('Valid Genie Floorplan home package. Nothing was uploaded.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
