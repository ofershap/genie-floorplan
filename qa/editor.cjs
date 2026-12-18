const {chromium}=require('playwright-core'), A=require('node:assert/strict'), path=require('node:path'), fs=require('node:fs');
const root=path.resolve(__dirname,'..'), shots=process.env.GENIE_QA_SHOTS||path.join(root,'qa-output');fs.mkdirSync(shots,{recursive:true});
async function points(shape,coords){for(const [x,y] of coords){const b=await shape.boundingBox();await shape.click({position:{x:b.width*x,y:b.height*y}})}}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 try{for(const [width,height,language] of [[1024,768,'he'],[390,650,'en']]){
   const p=await browser.newPage({viewport:{width,height},offline:true});p.setDefaultTimeout(5000);const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
   await p.setContent('<genie-floorplan-editor></genie-floorplan-editor><style>body{margin:8px;background:#122127}</style>');await p.addScriptTag({path:path.join(root,'dist/genie-floorplan.js')});
   await p.evaluate(lang=>{window.fixture={editor:document.querySelector('genie-floorplan-editor'),calls:[],revision:null,saved:null,block:false,states:{'light.fixture':{attributes:{friendly_name:'Fictional light'}},'sensor.fixture':{attributes:{friendly_name:'Fictional sensor'}},'scene.fixture':{attributes:{friendly_name:'Fictional scene'}}}};const f=window.fixture;
    f.h={user:{id:'admin',is_admin:true},connected:true,connection:{},language:lang,states:f.states,callService:()=>{throw Error('Preview must not call HA services')},callWS:async m=>{f.calls.push(m);if(m.type.endsWith('/get_editable'))return {home:f.saved,revision:f.revision};if(f.block)throw {code:'revision_conflict'};if(m.revision!==f.revision)throw Error('Revision mismatch');f.saved=structuredClone(m.home);return {revision:f.revision='a'.repeat(64)}}};
    f.editor.setConfig({home:'editor-fixture',language:lang});f.editor.hass=f.h;
   },language);
   const card=p.locator('genie-floorplan-editor'),l=s=>card.locator(s),shape=l('svg#draw');
   await l('#add-floor').click();
   await l('#upload').setInputFiles({name:'fictional.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg/>')});await l('#messages').getByText(language==='he'?/בחר תמונת/:/Choose a PNG/).waitFor();
   await l('#upload').setInputFiles(path.join(root,'art/genie-demo-main.png'));await l('.ve-plane img').waitFor();await l('#ve-add').click();await l('#add-room').click();
   await l('#save').click();await l('#messages').getByText(language==='he'?/לפחות חדר/ :/at least one drawn room/).waitFor();
   await points(shape,[[.17,.22],[.61,.22],[.61,.67],[.19,.67]]);await l('#undo').click();await points(shape,[[.19,.67]]);await l('#apply').click();
   const editRoom=async()=>{await l('#ve-settings-button').click();const section=l('#ve-room-settings');if(!await section.getAttribute('open')&&await section.getAttribute('open')!=='' )await section.locator('summary').click();};await editRoom();await l('#mode-lightPolygon').click();await points(shape,[[.28,.30],[.55,.30],[.52,.49],[.32,.55]]);await l('#apply').click();
   const marker=l('[data-row^="room:"][data-what=control]');await marker.scrollIntoViewIfNeeded();const b=await marker.boundingBox();const startX=b.x+b.width/2,startY=b.y+b.height/2;await p.mouse.move(startX,startY);await p.mouse.down();await p.mouse.move(startX+36,startY+21,{steps:6});await p.mouse.up();await marker.focus();await p.keyboard.press('ArrowRight');
   await editRoom();await card.getByLabel(language==='he'?'תאורת החדר':'Room light',{exact:true}).selectOption('light.fixture');
   await card.getByLabel(language==='he'?'מכשירים בחדר':'Room devices',{exact:true}).selectOption('sensor.fixture');await l('#add-devices').click();
   const floor=l('#ve-floor-settings');if(await floor.getAttribute('open')===null)await floor.locator('summary').first().click();await card.getByLabel(language==='he'?'סצנה או תסריט':'Scene or script',{exact:true}).selectOption('scene.fixture');await l('#add-scenes').click();
   await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:path.join(shots,`phase4-edit-${language}-${width}.png`),fullPage:true,animations:'disabled'});
   const pkg=l('#ve-package-settings');if(await pkg.getAttribute('open')===null)await pkg.locator('summary').first().click();await l('#preview').click();await l('#art').evaluate(x=>x.decode());A.equal(await l('.zone').count(),1);await l('#zone0').click();await l('#color2').click();await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:path.join(shots,`phase4-preview-${language}-${width}.png`),fullPage:true,animations:'disabled'});await l('#back').click();
   A.equal(await p.evaluate(()=>fixture.calls.length),1);
   await l('#save').click();await l('#messages').getByText(language==='he'?/השינויים נשמרו ב/ :/Saved to Home Assistant/).waitFor();
   const saved=await p.evaluate(()=>fixture.saved);const f=saved.scene.floors[0],room=f.rooms[0];A.equal(room.polygon.length,4);A.equal(room.lightPolygon.length,4);A(room.x>40&&room.x<70,JSON.stringify(room));A(room.y>47&&room.y<69);A.equal(saved.bindings.lights[room.id],'light.fixture');A.deepEqual(saved.bindings.devices[room.id],['sensor.fixture']);A.deepEqual(saved.bindings.scenes[f.id],['scene.fixture']);A(saved.assets[f.image].startsWith('data:image/webp;'));A(saved.assets[room.maskAsset].startsWith('data:image/png;'));
   await p.evaluate(()=>{fixture.editor.setConfig({home:'editor-fixture',language:fixture.h.language})});await shape.waitFor();await editRoom();A.equal(await card.getByLabel(language==='he'?'תאורת החדר':'Room light',{exact:true}).inputValue(),'light.fixture');await l('#ve-close-settings').click();
   await p.evaluate(()=>{fixture.block=true});await l('#save').click();await l('#messages').getByText(language==='he'?/גרסה חדשה/ :/newer version/).waitFor();A(await shape.isVisible());
   await p.evaluate(()=>{fixture.editor.hass={...fixture.h,user:{id:'member',is_admin:false}}});A.equal(await shape.count(),0);A.equal(await l('#save').count(),0);
   A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));A.deepEqual(errors,[]);A.deepEqual(requests,[]);
   console.log(`${width}×${height} ${language}: raster upload, polygons, marker drag and keys, entity selection, inert preview, local save/reload/conflict, denial`);await p.close();
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
