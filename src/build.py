from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from io import BytesIO
import base64
import json
import hashlib

root = Path(__file__).resolve().parent.parent
scene = json.loads((root/'examples/synthetic-house.json').read_text())
assets = {}
def inline(key, image, fmt, **opts):
    out=BytesIO(); image.save(out, fmt, **opts)
    assets[key] = 'data:image/'+fmt.lower()+';base64,'+base64.b64encode(out.getvalue()).decode()

for floor in scene['floors']:
    # This build reads only the explicitly listed, versioned fictional example.
    assert floor['id'] in ('main','upper','lower')
    img=Image.open(root/'art'/f"genie-demo-{floor['id']}.png").convert('RGB')
    img.thumbnail((1320,880)); inline(floor['image'], img, 'WEBP', quality=86, method=6)
    for room in floor['rooms']:
        mask=Image.new('L',(240,160)); ImageDraw.Draw(mask).polygon([(round(x*2.4),round(y*1.6)) for x,y in room['polygon']], fill=255)
        layer=Image.new('RGBA',mask.size); layer.putalpha(mask.filter(ImageFilter.GaussianBlur(room.get('feather',.85))))
        inline(room['maskAsset'],layer,'PNG',optimize=True)
fixture = json.dumps({'scene':scene,'assets':assets}, ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
source = (root/'src/preview.template.html').read_text().replace('</style>', (root/'src/natural-light.css').read_text()+'</style>',1)
(root/'dist/genie-floorplan-demo.js').write_text("const EXAMPLE="+fixture+";\ncustomElements.whenDefined('genie-floorplan').then(()=>{if(customElements.get('genie-floorplan-demo'))return;const Base=customElements.get('genie-floorplan');class Demo extends Base{setConfig(config){this._setSynthetic(config,EXAMPLE)}}customElements.define('genie-floorplan-demo',Demo);});\n")
modules='\n'.join((root/'src'/n).read_text() for n in ('scene.js','shadows.js','dashboard.js'))
output = root/'handoff/current-preview.html'
script='\n'+modules+'\nconst fixture='+fixture+';\nmountDashboard(document,fixture);\n'
script_digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
rendered=source.replace('/*__DATA__*/',script[1:-1]).replace('__GENIE_SCRIPT_HASH__',script_digest)
assert '__GENIE_SCRIPT_HASH__' not in rendered
output.write_text(rendered)
print(output,output.stat().st_size)
