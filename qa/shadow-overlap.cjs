const {chromium,webkit}=require('playwright-core'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),shots=process.env.GENIE_QA_SHOTS||path.join(root,'qa-output');fs.mkdirSync(shots,{recursive:true});
const base=JSON.parse(fs.readFileSync(path.join(root,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
const before=process.env.GENIE_BEFORE_CARD;
const points={outside:[150,31],top:[215,87],cross:[240,145],bottom:[261,224],left:[174,142],insideEdge:[177,100],outsideEdge:[174,100]};
const top=[176,54,322,164],bottom=[205,126,308,241];
const style='body{margin:0;--primary-text-color:#f2f3f5;--secondary-text-color:#b9c6cc;--card-background-color:#262c30;--divider-color:#5b686e;--primary-color:#8bc5ff;background:#22272c}';
const baselineState=['off','off'];
async function install(p,fixture,script){
 await p.setContent(`<style>${style}</style><genie-floorplan></genie-floorplan><genie-floorplan-editor style="display:none"></genie-floorplan-editor>`);
 await p.addScriptTag({path:script});
 await p.evaluate(f=>{
  const states=Object.fromEntries(Object.keys(f.bindings.lights).map(id=>[`light.fixture_${id}`,{state:'off',attributes:{supported_color_modes:['brightness']}}]));
  const r=document.querySelector('genie-floorplan'),e=document.querySelector('genie-floorplan-editor');
  window.fixture={r,e,states,calls:[],h:{user:{id:'fiction-admin',is_admin:true},connection:{},connected:true,language:'en',states,callService:(...x)=>fixture.calls.push(x),callWS:async m=>m.type.endsWith('get_editable')?{home:structuredClone(f),revision:'fixture'}:f}};
  window.setPair=(a,b)=>{states['light.fixture_lounge']={...states['light.fixture_lounge'],state:a};states['light.fixture_dining']={...states['light.fixture_dining'],state:b};fixture.h={...fixture.h,states:{...states}};r.hass=fixture.h;e.hass=fixture.h;};
  r.setConfig({home:'fictional'});r.hass=fixture.h;e.setConfig({home:'fictional'});e.hass=fixture.h;
 },fixture);
 const reader=p.locator('genie-floorplan');await reader.locator('#art').evaluate(i=>i.decode());return reader;
}
async function buildFixture(p,fixture){return p.evaluate(({f,top,bottom})=>{
 const raster=(rect,feather=false)=>{const c=document.createElement('canvas');c.width=480;c.height=320;const x=c.getContext('2d'),im=x.createImageData(480,320);
  if(feather){for(let y=rect[1];y<rect[3];y++)for(let a=rect[0];a<rect[2];a++)im.data[(y*480+a)*4+3]=Math.round(Math.min(1,(a-rect[0]+1)/42)*255);x.putImageData(im,0,0);}
  else{x.fillRect(rect[0],rect[1],rect[2]-rect[0],rect[3]-rect[1]);}return c.toDataURL();};
 const [l,,d]=f.scene.floors[0].rooms;
 f.assets[l.maskAsset]=raster(top);f.assets[d.maskAsset]=raster(bottom);l.demoOn=false;d.demoOn=false;
 f.bindings={lights:{[l.id]:'light.fixture_lounge',[d.id]:'light.fixture_dining'}};
 const soft=structuredClone(f);soft.assets[l.maskAsset]=raster(top,true);
 return {f,soft};
 },{f:fixture,top,bottom});}
const sample=async el=>el.locator('[data-genie-dim]').evaluate((c,pts)=>{const ctx=c.getContext('2d');return Object.fromEntries(Object.entries(pts).map(([k,[x,y]])=>[k,ctx.getImageData(x,y,1,1).data[3]]));},points);
const expected=(a,b)=>({outside:0,top:a==='off'?128:0,cross:a==='on'||b==='on'?0:a==='off'||b==='off'?128:0,bottom:b==='off'?128:0,left:0,insideEdge:a==='off'?128:0,outsideEdge:0});
const watch=async (p,tag,alpha)=>p.waitForFunction(({tag,alpha})=>{const ctx=document.querySelector(tag)?.shadowRoot?.querySelector('[data-genie-dim]')?.getContext('2d');return ctx&&ctx.getImageData(215,87,1,1).data[3]===alpha.top&&ctx.getImageData(240,145,1,1).data[3]===alpha.cross&&ctx.getImageData(261,224,1,1).data[3]===alpha.bottom;},{tag,alpha});
const update=(p,a,b)=>p.evaluate(([a,b])=>setPair(a,b),[a,b]);
(async()=>{
 const wk=process.env.GENIE_EDITOR_WEBKIT==='1', b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 const file=path.join(root,'dist/genie-floorplan.js');
 try{for(const [width,height] of [[1180,820],[390,844]]){
  const p=await b.newPage({viewport:{width,height},offline:!wk,reducedMotion:width===390?'reduce':'no-preference'});p.setDefaultTimeout(6500);const faults=[];p.on('pageerror',e=>faults.push(e.message));await p.route(/^https?:/,r=>r.abort());
  const {f,soft}=await buildFixture(p,base), reader=await install(p,f,file), editor=p.locator('genie-floorplan-editor');
  const first=expected(...baselineState);A.deepEqual(await sample(reader),first);
  if(width===1180&&!wk){
   const old=await b.newPage({viewport:{width,height},offline:true});
   // Compare the shipped renderer, with the same hard-edged mask assets and state.
   if(before){const ship=await install(old,f,before);await ship.locator('.gc-plane').screenshot({path:path.join(shots,'rectangles-before.png')});}
   else{await reader.evaluate(el=>{const l=el.shadowRoot.getElementById('gc-lights');l.removeAttribute('data-shadow-ready');l.querySelector('[data-genie-dim]').hidden=true;});await reader.locator('.gc-plane').screenshot({path:path.join(shots,'rectangles-before.png')});await reader.evaluate(el=>{const l=el.shadowRoot.getElementById('gc-lights');l.setAttribute('data-shadow-ready','');l.querySelector('[data-genie-dim]').hidden=false;});}
   await old.close();await reader.locator('.gc-plane').screenshot({path:path.join(shots,'rectangles-after-dark-dark.png')});
  }
  for(const [a,b] of [['off','on'],['on','off'],['on','on'],['off','unavailable'],['unavailable','off'],['on','unavailable'],['unavailable','on'],['unavailable','unavailable'],['off','off']]){
   await update(p,a,b);if(width>400)await watch(p,'genie-floorplan',expected(a,b));A.deepEqual(await sample(reader),expected(a,b),`${a}/${b}`);
   if(width===1180&&!wk&&a==='off'&&b==='on')await reader.locator('.gc-plane').screenshot({path:path.join(shots,'rectangles-after-dark-lit.png')});
   if(width===1180&&!wk&&a==='on'&&b==='off')await reader.locator('.gc-plane').screenshot({path:path.join(shots,'rectangles-after-lit-dark.png')});
  }
  await p.evaluate(()=>{fixture.r.style.display='none';fixture.e.style.display='block';scrollTo(0,0);});
  await editor.locator('.ve-plane img').evaluate(i=>i.decode());await editor.locator('#ve-sim').click();A.deepEqual(await sample(editor),first);
  await update(p,'on','off');if(width>400)await watch(p,'genie-floorplan-editor',expected('on','off'));A.deepEqual(await sample(editor),expected('on','off'));
  await update(p,'off','on'); // same crossing stays bright during the whole handoff
  A.equal((await sample(editor)).cross,0);
  if(width>400){await p.waitForFunction(()=>{const c=fixture.e.shadowRoot.querySelector('[data-genie-dim]').getContext('2d'),a=c.getImageData(215,87,1,1).data[3];return a>0&&a<128&&c.getImageData(240,145,1,1).data[3]===0;});await watch(p,'genie-floorplan-editor',expected('off','on'));}
  A.deepEqual(await sample(editor),expected('off','on'));
  if(!wk)await p.screenshot({path:path.join(shots,`rectangles-editor-${width}.png`)});
  A.deepEqual(await p.evaluate(()=>fixture.calls),[]);
  const preview=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});preview.on('pageerror',e=>faults.push(e.message));await preview.route(/^https?:/,r=>r.abort());
  const html=fs.readFileSync(path.join(root,'handoff/current-preview.html'),'utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,'').replace(/const fixture=[^\n]+/,()=>`const fixture=${JSON.stringify(f)};`);
  await preview.setContent(html);await preview.locator('#art').evaluate(i=>i.decode());
  const layout=preview.locator('body');A.deepEqual(await sample(layout),first);await preview.locator('#zone2').click();A.deepEqual(await sample(layout),expected('off','on'));
  if(!wk&&width===1180)await preview.locator('.artbox').screenshot({path:path.join(shots,'rectangles-offline-dark-lit.png')});
  await preview.close();
  const legacy=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});await legacy.route(/^https?:/,r=>r.abort());const legacyReader=await install(legacy,soft,file);
  const softPixels=await sample(legacyReader);A(softPixels.insideEdge>0&&softPixels.insideEdge<12);A.equal(softPixels.cross,128);A.equal(softPixels.bottom,128);
  await update(legacy,'off','on');A.equal((await sample(legacyReader)).insideEdge,softPixels.insideEdge);A.equal((await sample(legacyReader)).cross,0);await legacy.close();
  A.deepEqual(faults,[]);console.log(`${wk?'WebKit':'Chromium'} ${width}×${height}: nine state pairs, exact rectangular edges, retained legacy alpha, identical dashboard/editor/offline, no actuation`);await p.close();
 }}finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
