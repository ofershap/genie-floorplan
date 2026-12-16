const {chromium,webkit}=require('playwright-core'), A=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
const repo=path.resolve(__dirname,'..'), shots=process.env.GENIE_QA_SHOTS||path.join(repo,'qa-output');fs.mkdirSync(shots,{recursive:true});
const fixture=JSON.parse(fs.readFileSync(path.join(repo,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
fixture.scene.floors[0].shutters=[{id:'old-shade',name:'תריס קיים',x:15,y:18,width:12,height:4}];
fixture.bindings={lights:{lounge:'light.fixture_lounge'},shutters:{'old-shade':'cover.fixture_existing'}};
const states={
 'light.fixture_lounge':{state:'off',attributes:{friendly_name:'תאורה קיימת'}},
 'light.fixture_table':{state:'off',attributes:{friendly_name:'תאורת שולחן'}},
 'switch.fixture_vent':{state:'off',attributes:{friendly_name:'ונטה פיקטיבית'}},
 'cover.fixture_window':{state:'open',attributes:{friendly_name:'תריס לדוגמה',current_position:65,supported_features:15}},
 'cover.fixture_existing':{state:'closed',attributes:{friendly_name:'תריס קיים',current_position:0,supported_features:15}},
 'sensor.fixture_air':{state:'24',attributes:{friendly_name:'חיישן טמפרטורה'}}
};
const approx=(a,b,t=1.0)=>A(Math.abs(a-b)<t,`${a} is not within ${t} of ${b}`);
const bounds=async l=>{await l.scrollIntoViewIfNeeded();return await l.boundingBox();};
const drag=async(p,l,dx,dy)=>{const b=await bounds(l), x=b.x+b.width/2,y=b.y+b.height/2;await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:6});await p.mouse.up();};
const clickAt=async(p,l,x,y)=>{const b=await bounds(l);await p.mouse.click(b.x+b.width*x,b.y+b.height*y);};
(async()=>{
 const wk=process.env.GENIE_EDITOR_WEBKIT==='1';
 const b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
 try{for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,650],[320,590]]){
  const p=await b.newPage({viewport:{width,height},offline:!wk,hasTouch:width<500,colorScheme:width===1024||width===390?'dark':'light'});p.setDefaultTimeout(6000);
  await p.route(/^https?:/,route=>route.abort());
  const errors=[],net=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))net.push(r.url())});
  await p.setContent('<style>body{margin:8px;background:#f5f6f7;--primary-color:#125a9c;--primary-text-color:#20242b;--secondary-text-color:#475569;--card-background-color:#fff;--divider-color:#c6cdd5}@media(prefers-color-scheme:dark){body{background:#16181b;--primary-color:#8bc5ff;--primary-text-color:#eef2f6;--secondary-text-color:#b0bac4;--card-background-color:#23262a;--divider-color:#505961}}</style><genie-floorplan-editor></genie-floorplan-editor>');await p.addScriptTag({path:path.join(repo,'dist/genie-floorplan.js')});
  await p.evaluate(({fixture,states})=>{const f=window.fixture={editor:document.querySelector('genie-floorplan-editor'),calls:[],services:[],saved:structuredClone(fixture),revision:'before'};
   f.h={user:{id:'fixture-admin',is_admin:true},connection:{},connected:true,states,language:'he',callService:(...v)=>f.services.push(v),callWS:async m=>{f.calls.push(m.type);if(m.type.endsWith('get_editable'))return {home:structuredClone(f.saved),revision:f.revision};if(m.type.endsWith('save_home')){if(m.revision!==f.revision)throw Error('wrong revision');f.saved=structuredClone(m.home);return {revision:f.revision='saved'};}throw Error('unexpected WS');}};
   f.editor.setConfig({home:'fictional',language:'he'});f.editor.hass=f.h;
  },{fixture,states});
  const e=p.locator('genie-floorplan-editor'), q=s=>e.locator(s), plane=q('.ve-plane'), selected=q('.ve-control.is-selected');
  await plane.locator('img').evaluate(img=>img.decode());await p.waitForFunction(()=>document.querySelector('genie-floorplan-editor').shadowRoot.querySelector('.ve-plane').clientWidth>50);
  const geom=await e.evaluate(el=>{const r=el.shadowRoot, img=r.querySelector('.ve-plane img'), v=r.querySelector('.ve-view'), main=r.querySelector('.ve-main');const fit=Math.min(v.clientWidth,v.clientHeight*img.naturalWidth/img.naturalHeight);return {view:v.clientWidth,work:main.clientWidth,actual:img.clientWidth,fit,ratio:img.clientWidth/img.clientHeight,natural:img.naturalWidth/img.naturalHeight,root:el.scrollWidth};});
  A(geom.view/geom.work>=.799,JSON.stringify(geom));A(geom.actual/geom.fit>=.8,JSON.stringify(geom));approx(geom.ratio,geom.natural,.01);A(geom.root<=width);
  const pick=async id=>{await q('#ve-add').click();await q('#ve-entity').selectOption(id);await q('#ve-place').click();};
  const sheet=async open=>{const n=q('#ve-sheet');if(await n.isVisible()&&(await n.getAttribute('aria-expanded'))!==String(open))await n.click();};
  await pick('cover.fixture_window');await clickAt(p,plane,.60,.29);await clickAt(p,plane,.44,.20);await clickAt(p,plane,.70,.18);
  const get=()=>p.evaluate(()=>{const d=fixture.editor.draft;const f=d.scene.floors[0];return {shades:f.shutters,placements:f.placements,bindings:d.bindings,source:f.sourceSize,art:d.assets[f.image].length};});
  const shade=()=>get().then(f=>f.shades[1]);let s=await shade();approx(s.control[0],60);approx(s.endpoints[0][0],44);approx(s.endpoints[1][0],70);
  await sheet(true);A(await q('#ve-angle').isVisible());A(await q('#ve-control-x').inputValue()>100);const end1=q('[data-what=a]'),end2=q('[data-what=b]');
  const before=structuredClone(s);await sheet(false);await drag(p,end2,16,14);s=await shade();A(s.endpoints[1][0]>before.endpoints[1][0]+1);A(s.endpoints[1][1]>before.endpoints[1][1]+1);A.deepEqual(s.endpoints[0],before.endpoints[0]);A.deepEqual(s.control,before.control);
  await q('#ve-undo').click();A.deepEqual(await shade(),before);await q('#ve-redo').click();A.deepEqual(await shade(),s);
  await sheet(true);const prev=Number(await q('#ve-a-x').inputValue());await sheet(false);await end1.press('ArrowRight');await sheet(true);A.equal(Number(await q('#ve-a-x').inputValue()),prev+1);
  const end=(await shade()).endpoints;await sheet(false);await drag(p,selected,-15,20);A.deepEqual((await shade()).endpoints,end);A((await shade()).control[0]<s.control[0]);
  await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(shots,`visual-shutter-${width}.png`),animations:'disabled'});
  await pick('switch.fixture_vent');await clickAt(p,plane,.63,.55);await sheet(true);await q('#ve-kind').selectOption('fan');A.equal(await q('#ve-icon').inputValue(),'fan');
  await q('#ve-icon').selectOption('switch');A.equal((await get()).placements[0].icon,'switch');await q('#ve-icon').selectOption('fan');
  await q('#ve-sim').click();await q('#ve-sim-switch').click();A.equal(await q('.ve-paint .gc-fan-effect').count(),1);A.equal(await q('.ve-paint .gc-point-glow').count(),0);
  const vent=(await get()).placements[0];await sheet(false);await drag(p,q('[data-what=effect]'),24,14);const moved=(await get()).placements[0];A(moved.effect[0]>vent.effect[0]);A.deepEqual([vent.x,vent.y],[moved.x,moved.y]);
  await pick('light.fixture_table');await clickAt(p,plane,.75,.65);await sheet(true);await q('#ve-sim-switch').click();A.equal(await q('.ve-paint .gc-point-glow').count(),0); // A point without a room mask has no area tint.
  await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(shots,`visual-properties-${width}.png`),animations:'disabled'});await sheet(false);await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(shots,`visual-preview-${width}.png`),animations:'disabled'});
  await sheet(false);const beforeZoom=(await plane.boundingBox()).width;await q('#ve-zoom-in').click();A((await plane.boundingBox()).width>beforeZoom*1.2);await q('#ve-pan').click();const pos=await plane.boundingBox();await drag(p,q('.ve-view'),26,14);A((await plane.boundingBox()).x>=pos.x+20);await q('#ve-fit').click();approx((await plane.boundingBox()).width,beforeZoom,.1);await q('#ve-pan').click();
  await q('#ve-settings-button').click();await q('#ve-floor-settings > summary').click();const prior=await get();const replacement=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=512;c.height=768;const g=c.getContext('2d');g.fillStyle='#80a0b0';g.fillRect(0,0,512,768);return c.toDataURL().split(',')[1];});await q('#upload').setInputFiles({name:'fictional-portrait.png',mimeType:'image/png',buffer:Buffer.from(replacement,'base64')});await q('#messages').getByText(/תמונה/).waitFor();const changed=await get();A.notEqual(prior.art,changed.art);A.deepEqual(changed.shades,prior.shades);A.deepEqual(changed.placements,prior.placements);A.deepEqual(changed.bindings,prior.bindings);A.deepEqual(changed.source,[512,768]);await plane.locator('img').evaluate(x=>x.decode());const replacementBox=await plane.boundingBox();approx(replacementBox.width/replacementBox.height,2/3,.01);
  await q('#save').click();await q('#messages').getByText(/השינויים נשמרו/).waitFor({state:'attached'});await p.evaluate(()=>fixture.editor.setConfig({home:'fictional',language:'he'}));await plane.locator('img').evaluate(img=>img.decode());
  A.deepEqual((await get()).placements,changed.placements);A.deepEqual((await get()).shades,changed.shades);A.deepEqual(await p.evaluate(()=>fixture.calls),['genie_floorplan/get_editable','genie_floorplan/save_home','genie_floorplan/get_editable']);A.deepEqual(await p.evaluate(()=>fixture.services),[]);A.deepEqual(errors,[]);A.deepEqual(net,[]);
  console.log(JSON.stringify({browser:wk?'WebKit':'Chromium',width,height,workspace:geom.view/geom.work,fill:geom.actual/geom.fit,assertions:'PASS'}));await p.close();
 }}finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
