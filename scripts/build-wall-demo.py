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
<title>Genie Floorplan · Demo</title><style>html{background:#131517;color:#f5f4ef;--primary-text-color:#f5f4ef;--secondary-text-color:#d5dfdb;--card-background-color:#283437;--primary-color:#9cc7bf;--divider-color:#cadad64a;color-scheme:dark;font:14px system-ui,sans-serif}body{margin:0;min-height:100dvh}header{padding-inline:max(12px,env(safe-area-inset-left)) max(12px,env(safe-area-inset-right));padding-top:env(safe-area-inset-top);display:flex;justify-content:space-between;gap:12px;align-items:center;background:#22282b;min-height:44px}header button{font:inherit;color:inherit;background:#343b40;border:1px solid #fff4;border-radius:8px;padding:7px 10px;min-height:34px}</style></head><body><header><span id="demo-notice"></span><button id="demo-language" type="button"></button></header><genie-floorplan></genie-floorplan><script>'''+script+'''</script></body></html>'''
(root/'handoff/wall-tablet-preview.html').write_text(html.replace('__HASH__',digest))
