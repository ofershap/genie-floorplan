"""Stage a clean source candidate without Git history. Does not license or publish it."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys

ROOT=Path(__file__).resolve().parents[1]
EXACT={'.gitignore','README.md','README.he.md','LICENSE','NOTICE.md','CONTRIBUTING.md','SECURITY.md','hacs.json',
       'handoff/current-preview.html','handoff/wall-tablet-preview.html','examples/synthetic-house.json','ha-synthetic.example.yaml',
       'dist/genie-floorplan.js','dist/genie-floorplan-demo.js','custom_components/genie_floorplan/brand/icon.png'}
SAFE_DOCS={'architecture.md','ha-local.md','verification.md','release-checklist.md','rendering.md','roadmap.md','privacy.md','hacs-install.md','wall-tablet.md'}
DOC_MEDIA={'docs/screens/release-hero.png','docs/screens/release-walkthrough.gif'}
RASTERS={'art/genie-demo-main.png','art/genie-demo-upper.png','art/genie-demo-lower.png'}
PREFIXES={'src':{'.html','.py','.js','.css'},'qa':{'.py','.cjs','.txt'},
          'scripts':{'.py'},'custom_components/genie_floorplan':{'.py','.js','.json'}}


def git(*argv):
    return subprocess.check_output(['git','-C',str(ROOT),*argv])


def allowed(path):
    if path.as_posix() in EXACT|DOC_MEDIA|RASTERS:
        return True
    if path.parent==Path('docs'):
        return path.name in SAFE_DOCS
    return path.suffix in PREFIXES.get(path.parent.as_posix(),set())


def stage(ref, target):
    if not isinstance(ref,str) or ref.startswith('-'):
        raise SystemExit('Invalid commit')
    commit=git('rev-parse','--verify',f'{ref}^{{commit}}').decode().strip()
    root=Path(target).resolve()
    if root.exists() or root==ROOT or ROOT in root.parents:
        raise SystemExit('Choose a new directory outside the repo')
    files=[]
    for entry in git('ls-tree','-rz',commit).split(b'\x00'):
        if not entry:
            continue
        info,name=entry.split(b'\t',1); mode,kind,oid=info.split()
        path=Path(name.decode())
        if not allowed(path):
            continue
        if kind!=b'blob' or mode not in {b'100644',b'100755'} or path.is_absolute() or '..' in path.parts:
            raise SystemExit('Non-regular file in release allowlist')
        data=git('cat-file','blob',oid.decode())
        files.append((path,data))
    names={p.as_posix() for p,_ in files}
    if not {'README.md','README.he.md','dist/genie-floorplan.js','handoff/current-preview.html'}<=names:
        raise SystemExit('Release candidate is missing required files')
    root.mkdir(parents=True,mode=0o700)
    hashes={}
    for path,data in files:
        output=root/path
        output.parent.mkdir(parents=True,exist_ok=True)
        output.write_bytes(data)
        hashes[path.as_posix()]=hashlib.sha256(data).hexdigest()
    manifest=root/'source-candidate-manifest.json'
    manifest.write_text(json.dumps({'files':hashes,'status':'local candidate; not licensed or approved for publication'},indent=2)+'\n')
    return len(files)


if __name__=='__main__':
    if len(sys.argv)!=3:
        raise SystemExit('Use: python scripts/export-release-source.py commit /path/to/new-directory')
    print(f'Staged {stage(*sys.argv[1:])} exact allowlisted files. No history, license grant or deployment.')
