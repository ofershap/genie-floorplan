const {chromium,webkit}=require('playwright-core'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),shots=process.env.GENIE_QA_SHOTS||path.join(root,'qa-output');fs.mkdirSync(shots,{recursive:true});
const demo=fs.readFileSync(path.join(root,'handoff/wall-tablet-preview.html'));
const card=fs.readFileSync(path.join(root,'dist/genie-floorplan.js'));
const fixture=JSON.parse(fs.readFileSync(path.join(root,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
const allSizes=[[1024,768],[1180,820],[1366,1024],[1366,768],[1920,1080],[390,844],[844,390]];
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=http.createServer((req,res)=>{if(req.url==='/demo'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(demo);}if(req.url==='/card'){res.setHeader('Content-Type','text/javascript');return res.end(card);}res.setHeader('Content-Type','text/html; charset=utf-8');res.end('<style>body{margin:0;background:#181b20;color:#eee;--primary-text-color:#eee;--secondary-text-color:#d5dedd;--card-background-color:#283437;--primary-color:#9cc7bf;--divider-color:#cadad648}#ha-chrome{height:56px;background:#263039}#host{width:100%;}#ha-chrome[hidden]{display:none}</style><div id="ha-chrome" aria-label="Simulated HA toolbar"></div><div id="host"><genie-floorplan></genie-floorplan></div><script src="/card"></script>');});
const wk=process.env.GENIE_WALL_WEBKIT==='1';
const shot=async(p,w,h,s)=>{if(process.env.GENIE_WALL_CAPTURE==='0')return;await p.screenshot({path:path.join(shots,`${wk?'webkit-':''}${w}x${h}-${s}.png`),timeout:5000});};
async function geometry(q,viewport,expanded){
 return q('.gc').evaluate((el,{viewport,expanded})=>{
  const root=el.getRootNode(),stage=root.getElementById('gc-stage').getBoundingClientRect(),image=root.getElementById('art'),a=image.getBoundingClientRect();
  const markers=[...root.querySelectorAll('.gc-marker')].map(b=>{const r=b.getBoundingClientRect(),point=(axis)=>parseFloat(b.style.getPropertyValue('--g'+axis))/100,dx=r.x+r.width/2-(a.x+a.width*point('x')),dy=r.y+r.height/2-(a.y+a.height*point('y'));return {dx,dy,w:r.width,h:r.height,hit:b.contains(root.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),label:b.ariaLabel}});
  const shell=el.getBoundingClientRect();return {ratio:image.naturalWidth/image.naturalHeight,artRatio:a.width/a.height,stage:[stage.width,stage.height],outside:[a.left<stage.left-.1||a.right>stage.right+.1,a.top<stage.top-.1||a.bottom>stage.bottom+.1],motion:markers,full:[shell.y,shell.bottom],pageScroll:document.documentElement.scrollHeight>viewport.height+1,expanded};
 },{viewport,expanded});
}
function assertGeom(g,w,h,id,{noScroll=false,allowOccluded=false}={}){
 A(Math.abs(g.ratio-g.artRatio)<.006,JSON.stringify({w,h,id,g}));A.deepEqual(g.outside,[false,false]);A(g.motion.length>=4);
 for(const m of g.motion){A(Math.abs(m.dx)<.7&&Math.abs(m.dy)<.7,JSON.stringify({w,h,id,m}));A.equal(m.w,44);A.equal(m.h,44);if(!allowOccluded)A(m.hit,JSON.stringify({w,h,id,m}));}
 if(noScroll){A(Math.abs(g.full[1]-h)<2,JSON.stringify({w,h,id,g}));A(!g.pageScroll,JSON.stringify({w,h,id,g}));}
}
const opts=q=>q('#gc-more').click().then(()=>q('#gc-display-settings').click());
const waitAttr=(q,a,v)=>q('.gc').evaluate((e,{a,v})=>new Promise((done,reject)=>{if(e.getAttribute(a)===v)return done();const m=new MutationObserver(()=>{if(e.getAttribute(a)===v){m.disconnect();done();}});m.observe(e,{attributes:true});setTimeout(()=>{m.disconnect();reject(new Error(a+' '+e.getAttribute(a)+' wanted '+v));},5000);}),{a,v});
async function mount(p,url){
 await p.goto(url);await p.evaluate(f=>{
  const states={},lights={};for(const floor of f.scene.floors)for(const r of floor.rooms){const id='light.fixture_'+r.id;lights[r.id]=id;states[id]={state:r.demoOn?'on':'off',attributes:{supported_color_modes:['rgb'],brightness:180}};}
  f.scene.floors[0].shutters=[{id:'fixture-shade',name:'West shade',x:55,y:19,width:11,height:5}];
  states['cover.fixture']={state:'open',attributes:{current_position:72,supported_features:15}};
  states['scene.fixture']={state:'scening',attributes:{friendly_name:'Evening'}};
  window.gWall={p:f,lights,states,bindings:{lights,shutters:{'fixture-shade':'cover.fixture'},scenes:{main:['scene.fixture']}}};
  const e=document.querySelector('genie-floorplan');window.calls=[];const connection={};
  window.setMap=(user='test-user',home='fixture',lang='en')=>{const h={user:{id:user},states,language:lang,connected:true,connection,callWS:async()=>({...f,bindings:gWall.bindings}),callService:async(d,s,o)=>{calls.push([d,s,o]);if(d==='light'&&s==='toggle'){const z=states[o.entity_id];z.state=z.state==='on'?'off':'on';e.hass={...h};}}};e.setConfig({home,language:lang});e.hass=h;};setMap();
 },fixture);
 return s=>p.locator('genie-floorplan').locator(s);
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
 const b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 try{for(const [width,height] of allSizes){
  const p=await b.newPage({viewport:{width,height},hasTouch:width<500||height<500,reducedMotion:'reduce'});p.setDefaultTimeout(6000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));const q=await mount(p,base);await q('#art').evaluate(i=>i.decode());
  const g=(id,options={})=>geometry(q,{width,height},id).then(x=>assertGeom(x,width,height,id,options));
  await g('regular');await shot(p,width,height,'normal');
  await opts(q);await q('#gc-display-wall').check();A.equal(await q('[data-display-pref=seconds]').inputValue(),'10');await q('[data-display-pref=seconds]').fill('3');await q('[data-display-pref=seconds]').press('Tab');
  await shot(p,width,height,'settings');await q('#gc-dismiss').click();
  await p.evaluate(()=>document.activeElement.shadowRoot.activeElement?.blur());
  await g('wall',{noScroll:true});await shot(p,width,height,'wall');
  await p.evaluate(()=>document.getElementById('ha-chrome').hidden=true);
  await p.waitForFunction(()=>{const e=document.querySelector('genie-floorplan').shadowRoot.querySelector('.gc');return Math.abs(e.getBoundingClientRect().height-innerHeight)<2;});
  await g('host-chrome-hidden',{noScroll:true});
  await waitAttr(q,'data-gc-idle','');await g('idle',{noScroll:true});await shot(p,width,height,'idle');
  const light=q('[data-tap-light][data-key="0"]'), lbox=await light.boundingBox();
  if(width<500||height<500)await p.touchscreen.tap(lbox.x+22,lbox.y+22);else await light.click();
  await p.waitForFunction(()=>calls.length===1);A.equal(await light.getAttribute('aria-pressed'),'false');
  const read=await q('[data-room-mask=lounge]').getAttribute('data-light-state');A.equal(read,'off');
  // Wake with a real empty-space pointer input, without intercepting the first light tap.
  const box=await q('#gc-stage').boundingBox();await p.mouse.click(box.x+box.width-8,box.y+box.height/2);await waitAttr(q,'data-gc-idle',null);
  const cover=q('[data-open=cover]').first();await cover.click();await q('#gc-cover-range').focus();await delay(3200);A.equal(await q('.gc').getAttribute('data-gc-idle'),null);A(await q('#gc-dialog').isVisible());
  await shot(p,width,height,'cover');await q('#gc-cover-range').press('ArrowUp');A.deepEqual((await p.evaluate(()=>calls)).at(-1),['cover','set_cover_position',{entity_id:'cover.fixture',position:73}]);await q('#gc-dismiss').click();
  const next=q('#gc-floors [data-floor="1"]');if(await next.isVisible())await next.click();else {await q('.gc-rail-menu').click();await q('#gc-dialog [data-floor="1"]').click();}
  await q('#art').evaluate(i=>i.decode());A(await q('#art').getAttribute('alt').then(x=>x.includes('Upper')));
  await shot(p,width,height,'floor');
  const isNative=await p.evaluate(()=>document.fullscreenEnabled);
  await q('#gc-fullscreen').click();await q('.gc').evaluate(e=>new Promise((resolve,reject)=>{if(e.dataset.gcView)return resolve();const m=new MutationObserver(()=>{if(e.dataset.gcView){m.disconnect();resolve();}});m.observe(e,{attributes:true});setTimeout(()=>{m.disconnect();reject(Error('Fullscreen did not enter'));},4000);}));
  const actual=await q('.gc').getAttribute('data-gc-view');await g('fullscreen');await shot(p,width,height,'fullscreen');
  if(actual==='native')await p.evaluate(()=>document.exitFullscreen());else await p.keyboard.press('Escape');
  await waitAttr(q,'data-gc-view','');
  A.deepEqual(errors,[]);console.log(JSON.stringify({width,height,engine:wk?'WebKit':'Chromium',isNative,actual,coverage:'regular wall hidden floor light cover fullscreen'}));await p.close();
 }
 const p=await b.newPage({viewport:{width:1180,height:820},reducedMotion:'reduce'});p.setDefaultTimeout(5000);
 await p.addInitScript(()=>{if(!sessionStorage.getItem('seeded')){
   localStorage.setItem('genie.diagnostics.v1:test-user,fixture',JSON.stringify([[100,'Page hidden']]));
   sessionStorage.setItem('seeded','1');
 }});
 const q=await mount(p,base);
 await p.evaluate(()=>{const e=document.querySelector('genie-floorplan').shadowRoot.querySelector('.gc');e.requestFullscreen=()=>Promise.reject(new DOMException('denied','NotAllowedError'));});
 await q('#gc-fullscreen').click();await waitAttr(q,'data-gc-view','viewport');await shot(p,1180,820,'fallback');
 await q('#gc-more').click();await p.keyboard.press('Escape');A(await q('#gc-dialog').isHidden());A.equal(await q('.gc').getAttribute('data-gc-view'),'viewport');await p.keyboard.press('Escape');await waitAttr(q,'data-gc-view','');
 await opts(q);await q('#gc-display-wall').check();await q('#gc-display-floors').uncheck();await q('[data-display-pref=scale]').fill('125');await q('[data-display-pref=opacity]').fill('50');await q('#gc-dismiss').click();
 const records=await p.evaluate(()=>({keys:Object.keys(localStorage),values:Object.values(localStorage)}));A.equal(records.keys.length,2);
 A.equal(records.keys.filter(k=>/^genie\.display\.v1\.[a-f0-9]+$/.test(k)).length,1);
 const idx=records.keys.findIndex(k=>/^genie\.diagnostics\.v2\.[a-f0-9]+$/.test(k));
 A(idx>=0);A.deepEqual(JSON.parse(records.values[idx])[0],[100,'Page hidden']);
 A(!JSON.stringify(records).includes('test-user'));A(!JSON.stringify(records).includes('fixture'));A(!JSON.stringify(records).includes('data:image'));
 await mount(p,base);await waitAttr(q,'data-gc-wall','');A(await q('#gc-floors').isHidden());A.equal(await q('.gc').evaluate(e=>Number(e.style.getPropertyValue('--gc-marker-scale')).toFixed(3)),'1.125');
 await p.setViewportSize({width:844,height:390});await p.waitForFunction(()=>Math.abs(document.querySelector('genie-floorplan').shadowRoot.querySelector('.gc').getBoundingClientRect().bottom-390)<2);
 await p.setViewportSize({width:390,height:844});await p.waitForFunction(()=>Math.abs(document.querySelector('genie-floorplan').shadowRoot.querySelector('.gc').getBoundingClientRect().bottom-844)<2);
 await p.evaluate(()=>setMap('alt-user'));A.equal(await q('.gc').getAttribute('data-gc-wall'),null);await p.evaluate(()=>setMap('test-user','alt-home'));A.equal(await q('.gc').getAttribute('data-gc-wall'),null);
 await p.setViewportSize({width:844,height:390});await p.evaluate(()=>{const f=gWall.p.scene.floors[0];f.rooms[0].y=2;f.rooms[1].y=98;setMap('edge-case-user');});await opts(q);await q('#gc-display-wall').check();await q('#gc-dismiss').click();
 await q('#art').evaluate(i=>i.decode());const edge=await geometry(q,{width:844,height:390},'edge');assertGeom(edge,844,390,'edge',{noScroll:true});
 await p.goto(base+'/demo');const dm=s=>p.locator('genie-floorplan').locator(s);await dm('#art').evaluate(i=>i.decode());await p.locator('#demo-language').click();await opts(dm);await dm('#gc-display-wall').check();await dm('#gc-dismiss').click();A.equal(await dm('.gc').getAttribute('data-gc-wall'),'');console.log('Fullscreen rejection, nested Escape, local preference scope, and live offline-demo component pass.');
 }finally{await b.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exit(1)});
