"""Inventory reachable Git history without printing matching content or authors."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys

ROOT=Path(__file__).resolve().parents[1]
FINGERPRINTS={
    'credential-like text': rb'(?:github_pat_[a-z0-9_]{35,}|gh[pousr]_[a-z0-9]{24,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|eyJ[A-Za-z0-9_-]{40,}\.[A-Za-z0-9_-]{30,}\.[A-Za-z0-9_-]{30,})',
    'private network URL': rb'https?://(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2[0-9]|3[01])\.\d{1,3}\.\d{1,3}|[^/\s]+\.(?:local|lan)(?:/|\b))',
    'conversation artifact link': rb'(?:chatgpt\.com/(?:c|share|library)/|sandbox:/|/home/sandbox/|phonemsg-01|agent-01M)',
    'architectural file reference': rb'`[^`\n]{1,120}\.(?:skp|dwg|dxf)`',
}
SUFFIXES={'.png','.jpeg','.jpg','.webp','.gif','.svg','.pdf','.skp','.dwg','.dxf','.zip','.7z','.mp4'}


def git(*argv):
    return subprocess.check_output(['git','-C',str(ROOT),*argv])


def scan(roots):
    count=0; media={}; flags={}; missing=[]
    for tip in roots:
        try:
            git('cat-file','-e',f'{tip}^{{commit}}')
        except subprocess.CalledProcessError:
            missing.append(tip)
    if missing:
        raise SystemExit(f'{len(missing)} input tips are not available locally')
    for line in git('rev-list','--objects','--all',*roots).splitlines():
        if b' ' not in line:
            continue
        raw_hash,raw_path=line.split(b' ',1)
        oid=raw_hash.decode(); p=raw_path.decode(errors='replace')
        if git('cat-file','-t',oid).strip()!=b'blob':
            continue
        data=git('cat-file','blob',oid);count+=1
        if Path(p).suffix.lower() in SUFFIXES or b'\x00' in data[:1024]:
            media.setdefault(p,[]).append(hashlib.sha256(data).hexdigest())
        else:
            # Don't report the audit patterns as detections against the audit itself.
            if p=='scripts/audit-history.py':
                continue
            for kind,rx in FINGERPRINTS.items():
                if re.search(rx,data,re.I):
                    flags.setdefault(kind,set()).add(p)
    return {'scanned_blob_versions':count,'binary_sha256':media,'flagged_paths':{k:sorted(v) for k,v in flags.items()},
            'provided_commit_tips':len(roots),'limits':'No GitHub comments, attachments, deleted ref server caches, visual review, legal review, or publication authorization.'}


if __name__=='__main__':
    tips=sys.argv[1:]
    if any(not re.fullmatch(r'[0-9a-f]{40}',t) for t in tips):
        raise SystemExit('Supply exact hexadecimal commit SHAs or omit arguments for local refs')
    print(json.dumps(scan(tips),indent=2,sort_keys=True))
