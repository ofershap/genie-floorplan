"""Stage only the offline fictional demo for a future, explicitly approved Pages deployment."""
from pathlib import Path
import shutil
import base64
import hashlib
import re
import sys

if len(sys.argv)!=2:
    raise SystemExit('Use: python scripts/build-pages-artifact.py /path/to/new-output')
root=Path(__file__).resolve().parents[1]
source=root/'handoff/wall-tablet-preview.html'
output=Path(sys.argv[1]).resolve()
if output==root or root in output.parents or output.exists():
    raise SystemExit('Choose a new output directory outside the repository')
text=source.read_text()
scripts=re.findall(r'<script>(.*?)</script>',text,re.S)
if len(scripts)!=1 or 'const fixture=' not in scripts[0] or "connect-src 'none'" not in text:
    raise SystemExit('Unexpected static demo source')
digest=base64.b64encode(hashlib.sha256(scripts[0].encode()).digest()).decode()
if f"script-src 'sha256-{digest}'" not in text:
    raise SystemExit('Static demo script is not the pinned CSP script')
output.mkdir(parents=True,exist_ok=False)
shutil.copyfile(source,output/'index.html')
(output/'.nojekyll').touch()
print('Staged two local demo files; nothing published.')
