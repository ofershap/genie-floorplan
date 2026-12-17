from pathlib import Path
import json,re
root=Path(__file__).resolve().parent.parent
s=(root/'src/preview.template.html').read_text();styles=re.search(r'<style>(.*?)</style>',s,re.S)[1]+(root/'src/natural-light.css').read_text();markup=re.search(r'</style>(.*?)<script>',s,re.S)[1]
styles=styles.replace(':root',':host').replace('html{',':host{').replace('body{','.shell{')+'\n:host{display:block;isolation:isolate}.shell{min-height:0;border-radius:18px}.map{height:auto;aspect-ratio:1.8;max-height:60dvh}.artbox{height:100%;width:min(83.4%,90dvh,900px)}@media(max-width:590px){.map{aspect-ratio:1.5;max-height:none}.artbox{width:100%}}'
modules='\n'.join((root/'src'/n).read_text() for n in ('scene.js','shadows.js','dashboard.js','display.js','card-dashboard.js','ha-card.js','editor-overlaps.js','editor-canvas.js','editor.js'))
card='const STYLES='+json.dumps('<style>'+styles+'</style>',ensure_ascii=False)+';\nconst MARKUP='+json.dumps(markup,ensure_ascii=False)+';\nconst GENIE_COMPACT_STYLES='+json.dumps('<style>'+(root/'src/card-dashboard.css').read_text()+(root/'src/natural-light.css').read_text()+'</style>',ensure_ascii=False)+';\nconst GENIE_EDITOR_CANVAS_CSS='+json.dumps((root/'src/editor-canvas.css').read_text()+(root/'src/natural-light.css').read_text(),ensure_ascii=False)+';\n'+modules
assert 'data:image/webp;base64,' not in card
(root/'dist/genie-floorplan.js').write_text(card)

(root/'custom_components/genie_floorplan/card.js').write_text(card)
