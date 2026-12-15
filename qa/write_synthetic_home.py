"""Write a new local package from the versioned, fictional build only."""
import json
import os
from pathlib import Path
import re
import sys


def fixture():
    built = (Path(__file__).resolve().parents[1] / 'dist/genie-floorplan-demo.js').read_text()
    bundle = json.loads(re.search(r'^const EXAMPLE=(.*);$', built, re.M)[1])
    return {**bundle, 'bindings': {'lights': {'lounge': 'light.fixture'}}}


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python qa/write_synthetic_home.py /local/path/to/new-example.json')
    dest = Path(sys.argv[1])
    if dest.suffix != '.json' or 'www' in dest.resolve().parts:
        raise SystemExit('The destination must be a new JSON file outside www')
    with os.fdopen(os.open(dest, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), 'w') as out:
        json.dump(fixture(), out, ensure_ascii=False)
