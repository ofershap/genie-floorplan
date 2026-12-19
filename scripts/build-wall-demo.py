"""Build a single-file fictional demo from the exact production reader."""
from pathlib import Path
import subprocess, sys, base64, hashlib
root=Path(__file__).resolve().parent.parent
subprocess.run([sys.executable,str(root/'src/make-card.py')],check=True)
fixture=(root/'dist/genie-floorplan-demo.js').read_text().splitlines()[0].removeprefix('const EXAMPLE=')
script=(root/'dist/genie-floorplan.js').read_text()+'\nconst fixture='+fixture+'\n'+(root/'src/wall-demo.js').read_text()
script=script.replace('</script','<\\/script')
digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
html='''<!doctype html><html dir="rtl" lang="he"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; connect-src 'none'; script-src 'sha256-__HASH__'">
<title>Genie FloorWish | Interactive 3D Floor Plan for Home Assistant</title>
<meta name="description" content="Try a Home Assistant wall tablet dashboard in your browser. Tap lights, move shutters and switch floors in a fictional home. No installation or login required.">
<link rel="canonical" href="https://ofershap.github.io/genie-floorplan/">
<meta property="og:title" content="Genie FloorWish | Interactive 3D Floor Plan for Home Assistant">
<meta property="og:description" content="Try a Home Assistant wall tablet dashboard in your browser. Tap lights, move shutters and switch floors in a fictional home. No installation or login required.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://ofershap.github.io/genie-floorplan/">
<meta property="og:image" content="https://raw.githubusercontent.com/ofershap/genie-floorplan/main/docs/screens/release-hero.png">
<meta name="twitter:card" content="summary_large_image">
<style>html{background:#131517;color:#f5f4ef;--primary-text-color:#f5f4ef;--secondary-text-color:#d5dfdb;--card-background-color:#283437;--primary-color:#9cc7bf;--divider-color:#cadad64a;color-scheme:dark;font:14px system-ui,sans-serif}body{margin:0;min-height:100dvh}header{padding-inline:max(12px,env(safe-area-inset-left)) max(12px,env(safe-area-inset-right));padding-top:env(safe-area-inset-top);display:flex;justify-content:space-between;gap:12px;align-items:center;background:#22282b;min-height:44px}header button{font:inherit;color:inherit;background:#343b40;border:1px solid #fff4;border-radius:8px;padding:7px 10px;min-height:34px}h1{margin:0;font-size:16px;white-space:nowrap}header a{color:#a5e2d6;font-weight:600;text-underline-offset:3px}#demo-notice{flex:1;color:#d5dfdb}@media(max-width:620px){header{gap:6px;font-size:12px}h1{font-size:14px}#demo-notice{display:none}header button{padding:4px 7px}}</style></head><body><header><h1 dir="ltr">Genie FloorWish</h1><span id="demo-notice"></span><a href="https://github.com/ofershap/genie-floorplan#install" target="_blank" rel="noopener noreferrer">GitHub ↗</a><button id="demo-language" type="button"></button></header><genie-floorplan></genie-floorplan><script>'''+script+'''</script></body></html>'''
(root/'handoff/wall-tablet-preview.html').write_text(html.replace('__HASH__',digest))
