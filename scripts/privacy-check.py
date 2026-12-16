#!/usr/bin/env python3
"""Preflight for proposed commits. Does not certify history or public readiness."""
import hashlib
from pathlib import PurePosixPath
import re
import subprocess
import sys

PINNED_RASTERS = {
    'docs/screens/shutter-desktop.png': 'e9119b075ea67ad548c67e67512c5dcc205af4e6567ba47dab1979bdd6d7694b',
    'docs/screens/shutter-phone.png': '77fee9cb1c9086cb882156631cee1f168de380b202e9fa457cdaeacb8490d7b5',
    'docs/screens/shutter-tablet.png': 'a64123f33529040f727d880e44532d3a00b5ac25d07b629debea7a40db198dce',
    'docs/screens/compact-desktop.png': '1453494172b0f09a344cc79721dce8c5b6fd5efef86dfc193014e231e2bae020',
    'docs/screens/compact-phone.png': 'f4619f3837e4569e92908e73cdd99d2d1849cf3e3a44478f3f829e04b5f56c77',
    'docs/screens/compact-shutter.png': '6e1f62c3e4ea96c69a2454946b0d402d87b5eb8db2c22f6b34088a6d9edce62f',
    'docs/screens/compact-tablet.png': '146a9ed0f2a322f30dc8ba9f589ae94bc5445e7645f8881009a920d334de9dbb',
    'art/genie-demo-lower.png': 'b4bb05bafb99bf0628d04a2652c94c7d3b3da86c42ab960ef8fb24203f2422b7',
    'art/genie-demo-main.png': '77ada4ab9e04cd8090129a1b07bcd293dae8d7868b6d201af8e01ffb1a328962',
    'art/genie-demo-upper.png': '80be9a1ac992893d6763a364f50aa80f61c0121e494e9d16e5042c6a83f2b59e',
    'docs/screens/release-hero.png': 'd5b58658c3268c1de4ca1e16ed1d13bd11d751a34d48e6b3e769d4d013c38b68',
    'docs/screens/release-walkthrough.gif': 'bb1e5836f491f9705bc3470d7fac2a79d62436d54485c420d78a3ad617407cc6',
    'custom_components/genie_floorplan/brand/icon.png': 'db613971d907787e7b91daec22863db0bb15c1637ec3a19553e6b1d0ba0336ec',
}
INLINED_FIXTURE = {'dist/genie-floorplan-demo.js', 'handoff/current-preview.html','handoff/wall-tablet-preview.html'}
MEDIA = {'.png','.jpg','.jpeg','.webp','.gif','.svg','.tif','.tiff','.heic','.avif','.mp4','.mov','.pdf','.skp','.dwg','.dxf','.zip','.7z'}
BLOCKED_DIRS = {'private','exports','node_modules','qa-output'}
SECRET = re.compile(rb'gh[pousr]_[A-Za-z0-9]{24,}|github_pat_[A-Za-z0-9_]{44,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----')
DATA = re.compile(rb'data:image/(?:png|jpeg|webp|svg\+xml);base64,[a-zA-Z0-9+/=]{64,}',re.I)

def unsafe(name, content):
    p=PurePosixPath(name); low=[x.lower() for x in p.parts]
    if set(low)&BLOCKED_DIRS or any(x.startswith('.env') or '.local.' in x or x.endswith('.local') for x in low):return True
    if p.suffix.lower() in MEDIA:
        return hashlib.sha256(content).hexdigest()!=PINNED_RASTERS.get(name)
    if name=='examples/synthetic-house.json':
        try:
            import json
            j=json.loads(content); assert j['version']==1
            assert [f['id'] for f in j['floors']]==['main','upper','lower']
            assert all(set(f)<={'id','label','short','labelEn','image','rooms'} and f['image']==f"floor-{f['id']}" for f in j['floors'])
            assert all(set(r)<={'id','name','nameEn','x','y','polygon','feather','fx','fy','fx2','fy2','rx','ry','rx2','ry2','led','maskAsset','demoOn'} for f in j['floors'] for r in f['rooms'])
        except Exception:return True
    if SECRET.search(content):return True
    if DATA.search(content) and name not in INLINED_FIXTURE and name!='qa/config.cjs':return True
    return p.suffix.lower() not in {'.js','.cjs','.css','.html','.json','.md','.py','.yaml','.yml','.txt',''}

if __name__=='__main__':
    paths=subprocess.check_output(['git','diff','--cached','--name-only','--diff-filter=ACMR','-z']).decode().strip('\0').split('\0')
    bad=[]
    for p in filter(None,paths):
        content=subprocess.check_output(['git','show',f':{p}'])
        if unsafe(p,content):bad.append(p)
    if bad:
        print('Privacy preflight denied one or more staged paths. Remove them or submit the synthetic asset for separate review.')
        sys.exit(1)
    print('Staged privacy preflight passed; human audit still required.')
