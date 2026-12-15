const {chromium}=require('playwright-core');
const A=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..'),shots=process.env.GENIE_QA_SHOTS||path.join(root,'qa-output');
const fixture=JSON.parse(fs.readFileSync(path.join(root,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
const domains=['climate','media_player','vacuum','camera','lock','sensor','binary_sensor'];
const names=['Temperature control','Living room audio','Cleaning robot','Entry camera','Door lock','Thermometer','Window sensor'];
const bindings={lights:{lounge:'light.fixture',kitchen:'switch.fixture'},covers:{main:'cover.fixture'},devices:{lounge:domains.map(d=>d+'.fixture'),garden:['sensor.fixture']},scenes:{main:['scene.evening','scene.unreachable'],upper:['scene.upstairs']}};
const states={
 'light.fixture':{state:'on',attributes:{brightness:128,supported_color_modes:['rgb'],rgb_color:[255,191,101]}},
 'switch.fixture':{state:'off',attributes:{}},
 'cover.fixture':{state:'open',attributes:{current_position:62,supported_features:4}},
 'scene.evening':{state:'unknown',attributes:{friendly_name:'Evening scene'}},
 'scene.upstairs':{state:'unknown',attributes:{friendly_name:'Upstairs only'}},
 'scene.unreachable':{state:'unavailable',attributes:{friendly_name:'Offline scene'}}
};
for(const [i,d] of domains.entries())states[d+'.fixture']={state:['heat','paused','docked','idle','locked','23.5','off'][i],attributes:{friendly_name:names[i],...(d==='sensor'?{unit_of_measurement:'°C'}:{})}};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 for(const [width,height,language] of [[1024,768,'he'],[390,650,'en']]){
  const p=await browser.newPage({viewport:{width,height},offline:true});
  const requests=[],errors=[];p.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});p.on('pageerror',e=>errors.push(e.message));
  await p.setContent('<main style="padding:8px"><genie-floorplan></genie-floorplan></main><style>body{margin:0;background:#142023}</style>');
  await p.addScriptTag({path:path.join(root,'dist/genie-floorplan.js')});
  await p.evaluate(({fixture,bindings,states,language})=>{
   const card=document.querySelector('genie-floorplan');const user={id:'fixture-admin',is_admin:true};
   window.check={card,services:[],details:[],loads:[],queued:[],h:{user,language,states,connection:{},connected:true}};const q=window.check;
   q.h.callService=async(...args)=>{q.services.push(args);if(q.rejectService)throw Error('Simulated denial')};
   q.h.callWS=msg=>{q.loads.push(msg);if(q.hold&&q.h.user.is_admin)return new Promise((ok,bad)=>q.queued.push({ok,bad}));return q.h.user.id==='other'?Promise.reject({code:'unauthorized'}):Promise.resolve({...fixture,bindings})};
   q.fresh=()=>{card.hass={...q.h}};q.payload={...fixture,bindings};
   card.setConfig({home:'synthetic-example',language});q.fresh();document.addEventListener('hass-more-info',e=>q.details.push(e.detail.entityId));
  },{fixture,bindings,states,language});
  const c=p.locator('genie-floorplan'), l=s=>c.locator(s);
  await l('#art').evaluate(x=>x.decode());
  A.deepEqual(await p.evaluate(()=>check.loads),[{type:'genie_floorplan/get_home',home_id:'synthetic-example'}]);
  A(!(await l('#preset-bar').isVisible()));A(!(await l('#demo-actions').isVisible()));
  A.equal(await l('#coverv').innerText(),'62%');
  if(language==='he'){A((await l('#device4').innerText()).includes('Door lock נעול'));A((await l('#device2').innerText()).includes('Cleaning robot בתחנת העגינה'));}
  if(width===1024){for(const sel of ['#art','#brightness','#coverpos','#ha-scene0','#ha-scene1']){const r=await l(sel).boundingBox();A(r&&r.y+r.height<=height,sel+' outside first viewport');}}A.equal(await l('#brightnessv').innerText(),'50%');
  A((await l('.device-reading').first().innerText()).includes('23.5 °C'));A.equal(await l('button[data-device]').count(),5);
  A(await l('#ha-scene1').isDisabled());A(!await l('#ha-scene0').isDisabled());
  for(let i=0;i<5;i++)await l('#device'+i).click();
  await l('#cover').click();
  A.deepEqual(await p.evaluate(()=>check.details),[...domains.slice(0,5).map(d=>d+'.fixture'),'cover.fixture']);
  A.deepEqual(await p.evaluate(()=>check.services),[]);
  await l('#coverpos').focus();await p.keyboard.press('Home');
  A.deepEqual(await p.evaluate(()=>check.services.at(-1)),['cover','set_cover_position',{entity_id:'cover.fixture',position:0}]);
  await l('#ha-scene0').click();
  A.deepEqual(await p.evaluate(()=>check.services.at(-1)),['scene','turn_on',{entity_id:'scene.evening'}]);
  await p.evaluate(()=>{check.h.states['camera.fixture'].state='unavailable';check.h.states['sensor.fixture'].state='25.0';check.h.states['cover.fixture'].attributes.current_position=27;check.fresh()});
  A(await l('#device3').isDisabled());A((await l('.device-reading').first().innerText()).includes('25.0 °C'));A.equal(await l('#coverv').innerText(),'27%');
  await l('#zone5').evaluate(el=>{ if(el.dataset.pick) el.click() });
  const roomOnly=l('button.zone[data-pick]').first();if(await roomOnly.count()){await roomOnly.click();A(await l('.device-reading').first().isVisible());await l('#zone0').click()}
  await l('#tab1').click();A.equal(await l('#ha-scene0').innerText(),'Upstairs only');A.equal(await l('#coverpos').count(),0);
  await l('#tab0').click();const n=await p.evaluate(()=>check.loads.length);A.equal(n,1);
  await p.evaluate(()=>{check.rejectService=true});await l('#ha-scene0').click();await l('#fault').waitFor({state:'visible'});
  await p.evaluate(()=>{check.rejectService=false});await l('#ha-scene0').click();
  await p.evaluate(()=>window.scrollTo(0,0));await l('#art').evaluate(x=>x.decode());
  await p.screenshot({path:path.join(shots,`phase3-${language}-${width}.png`),fullPage:true});
  A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.evaluate(()=>{check.h.connected=false;check.fresh()});A.equal(await l('#art').count(),0);
  await p.evaluate(()=>{check.hold=true;check.h.connected=true;check.fresh()});
  await p.waitForFunction(()=>check.queued.length===1);
  await p.evaluate(()=>{check.h.user={id:'other',is_admin:false};check.fresh();check.queued.shift().ok(check.payload)});
  A.equal(await l('#art').count(),0);A(await l('ha-card').isVisible());
  A.equal(await p.evaluate(()=>check.loads.length),3);
  await p.evaluate(()=>{check.hold=false;check.h.user={id:'fixture-admin',is_admin:true};check.h.connection={};check.fresh()});
  await l('#art').evaluate(x=>x.decode());A.equal(await p.evaluate(()=>check.loads.length),4);
  await p.evaluate(()=>{check.h.callWS=()=>Promise.reject({code:'home_unavailable'});check.fresh();check.card.setConfig({home:'missing'})});
  A.equal(await l('#art').count(),0);A(await l('ha-card').isVisible());A.deepEqual(requests,[]);A.deepEqual(errors,[]);
  console.log(`${width}×${height} ${language}: private home lifecycle, domain details, read-only sensors, cover/scene actions, live updates and unavailable states`);
  await p.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
