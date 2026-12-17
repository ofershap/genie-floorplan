const {chromium,webkit}=require('playwright-core');
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const repo=path.resolve(__dirname,'..'),out=process.env.GENIE_QA_SHOTS||path.join(repo,'qa-output');
fs.mkdirSync(out,{recursive:true});
const fixture=JSON.parse(fs.readFileSync(path.join(repo,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
const f=fixture.scene.floors[0], light=f.rooms.find(r=>r.id==='lounge'), legacyFan=f.rooms.find(r=>r.id==='garden');
Object.assign(light,{x:28,y:26,icon:'light'});
Object.assign(legacyFan,{x:48,y:26,fx:48,fy:26,kind:'fan',icon:'fan'});
const items=[
 ['studio_fan','Studio fan',68,26,'auto','fan',null,'fan'],
 ['desk_fan','Desk fan · custom icon',87,26,'fan','device',[87,11],'switch'],
 ['studio_switch','Outlet switch',28,52,'auto','switch',null,'switch'],
 ['studio_climate','Studio climate',48,52,'auto','climate',null,'climate'],
 ['studio_media','Music player',68,52,'auto','media',null,'media_player'],
 ['studio_vacuum','Robot vacuum',87,52,'auto','vacuum',null,'vacuum'],
 ['studio_camera','Studio camera',28,78,'auto','camera',null,'camera'],
 ['studio_lock','Studio lock',48,78,'auto','lock',null,'lock'],
 ['studio_sensor','Motion sensor',68,78,'auto','sensor',null,'binary_sensor'],
 ['studio_scene','Test scene',87,78,'auto','scene',null,'scene'],
];
f.placements=items.map(([id,name,x,y,kind,icon,effect])=>({id,name,x,y,kind,icon,effect:effect??[x,y]}));
f.shutters=[{id:'fictional-shade',name:'תריס לדוגמה',nameEn:'Sample shade',x:12,y:62,width:3,height:17}];
const bindings={lights:{lounge:'light.fixture_lounge',garden:'switch.fixture_legacy_fan'}, placements:Object.fromEntries(items.map(([id,,,,,,,domain])=>[id,`${domain}.${id}`])),devices:{lounge:['climate.studio_climate','media_player.studio_media','sensor.fixture_unrelated']},shutters:{'fictional-shade':'cover.fixture_shade'}};
const state=(s,name,extra={})=>({state:s,attributes:{friendly_name:name,...extra}});
const states={
 'light.fixture_lounge':state('on','Sample light'), 'switch.fixture_legacy_fan':state('off','Legacy fan'),
 'fan.studio_fan':state('off','Studio fan'), 'switch.desk_fan':state('off','Desk fan'), 'switch.studio_switch':state('off','Outlet switch'),
 'climate.studio_climate':state('off','Climate'), 'media_player.studio_media':state('paused','Media'),
 'vacuum.studio_vacuum':state('docked','Vacuum'), 'camera.studio_camera':state('idle','Camera'),
 'lock.studio_lock':state('unlocked','Lock'), 'binary_sensor.studio_sensor':state('on','Motion'), 'scene.studio_scene':state('unknown','Scene'),
 'sensor.fixture_unrelated':state('23','Unrelated sensor'), 'cover.fixture_shade':state('open','Shade',{current_position:68,supported_features:15}),
};
const extraStates={'climate.studio_climate':'cool','media_player.studio_media':'playing','vacuum.studio_vacuum':'cleaning','camera.studio_camera':'streaming'};
const wk=process.env.GENIE_EDITOR_WEBKIT==='1';
(async()=>{
 const b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 try{for(const [w,h] of [[1180,820],[390,650],[844,390],[320,590]]){
  const p=await b.newPage({viewport:{width:w,height:h},offline:!wk,reducedMotion:'no-preference',hasTouch:w<500});p.setDefaultTimeout(4500);const errors=[],network=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});await p.route(/^https?:/,r=>r.abort());
  await p.setContent('<style>body{margin:0;background:#131517;color:#fff;padding:12px;--primary-text-color:#f1f2f3;--secondary-text-color:#cad1d6;--card-background-color:#28313a}</style><genie-floorplan></genie-floorplan>');
  await p.addScriptTag({path:path.join(repo,'dist/genie-floorplan.js')});
  await p.evaluate(({fixture,bindings,states})=>{
   const el=document.querySelector('genie-floorplan'), q=window.markers={el, calls:[],online:true,states, ws:[]};
   const user={id:'fixture-viewer'}, connection={};
   q.update=(changes={},online=q.online)=>{q.online=online;for(const [id,state] of Object.entries(changes))q.states[id]={...q.states[id],state};el.hass={states:{...q.states},connected:online,language:'en',user,connection,callWS:async msg=>{q.ws.push(msg.type);return {...fixture,bindings};},callService:async(...args)=>{q.calls.push(args);}};};
   el.setConfig({home:'fictional',home_name:'Fictional home'});q.update();
  },{fixture,bindings,states});
  const card=p.locator('genie-floorplan'),q=s=>card.locator(s);
  await q('#art').evaluate(img=>img.decode());await p.waitForFunction(()=>document.querySelector('genie-floorplan').shadowRoot.getElementById('gc-plane').clientWidth>10);
  const light=q('[data-open=room]').first(), legacy=q('[data-open=room]').nth(1), shade=q('[data-open=cover]'), pin=i=>q(`[data-placement="${i}"]`);
  const css=loc=>loc.evaluate(n=>({bg:getComputedStyle(n,'::before').backgroundColor,border:getComputedStyle(n,'::before').borderStyle,color:getComputedStyle(n).color,spin:getComputedStyle(n.querySelector(':scope > svg')).animationName}));
  const on=loc=>loc.evaluate(n=>n.classList.contains('is-on'));
  const waitState=(loc,s)=>loc.evaluate((n,s)=>n.getAttribute('aria-pressed')===s,s);
  const update=(changes,online)=>p.evaluate(({changes,online})=>markers.update(changes,online),{changes,online});
  const results=()=>p.evaluate(()=>({calls:markers.calls,ws:markers.ws}));
  const actual=loc=>loc.evaluate(n=>{const r=n.getBoundingClientRect();return {ok:n.getRootNode().elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===n,size:[r.width,r.height]}});
  const lit=(await css(light)).bg;
  A(await on(light));A(!(await on(legacy)));A(!(await on(pin(0))));A(!(await on(pin(1))));A.equal((await css(pin(0))).spin,'none');
  A.notEqual((await css(shade)).bg,lit);A(!(await on(pin(8))));A(!(await on(pin(9))));
  for(const x of [legacy,pin(0),pin(1),pin(2)])A.deepEqual(await actual(x),{ok:true,size:[44,44]});
  if(!wk&&w===1180)await card.screenshot({path:path.join(out,'fan-off-desktop.png')});
  if(!wk&&w===390)await card.screenshot({path:path.join(out,'fan-off-phone.png')});
  if(w<500)await pin(0).tap();else await pin(0).click();
  A.equal(await waitState(pin(0),'false'),true);A.deepEqual((await results()).calls,[['fan','toggle',{entity_id:'fan.studio_fan'}]]);
  await update({'fan.studio_fan':'on'});A(await waitState(pin(0),'true'));
  A.equal((await css(pin(0))).bg,lit);A.equal((await css(pin(0))).spin,'gc-spin-marker');
  const frame=()=>pin(0).evaluate(n=>getComputedStyle(n.querySelector('svg')).transform);
  const matrix=await frame();await p.waitForTimeout(130);A.notEqual(await frame(),matrix);
  const target=await pin(0).elementHandle();await update({'sensor.fixture_unrelated':'26'});A(await target.evaluate(n=>n.isConnected));await target.dispose();
  await legacy.press('Enter');A.deepEqual((await results()).calls.at(-1),['switch','toggle',{entity_id:'switch.fixture_legacy_fan'}]);
  await pin(1).press('Enter');A.deepEqual((await results()).calls.at(-1),['switch','toggle',{entity_id:'switch.desk_fan'}]);
  await pin(2).press('Enter');A.deepEqual((await results()).calls.at(-1),['switch','toggle',{entity_id:'switch.studio_switch'}]);
  await update({...extraStates,'switch.fixture_legacy_fan':'on','switch.desk_fan':'on','switch.studio_switch':'on'});
  A(await pin(2).evaluate(n=>n.getRootNode().activeElement===n));
  for(const x of [legacy,pin(0),pin(1),pin(2),pin(3),pin(4),pin(5),pin(6)]){A(await on(x));A.equal((await css(x)).bg,lit);}
  A.equal((await css(pin(1))).spin,'none');A.equal(await pin(1).locator('.gc-fan-badge svg').evaluate(n=>getComputedStyle(n).animationName),'gc-spin');
  A.equal(await q('.gc-fan-effect').count(),1); // only the distinct, explicitly positioned effect remains
  for(const x of [shade,pin(7),pin(8),pin(9)])A(!(await on(x)));
  await pin(0).hover();A.equal((await css(pin(0))).bg,lit);
  if(!wk&&(w===1180||w===390)){
   const label=w===1180?'desktop':'phone';
   await p.mouse.move(1,1);await pin(0).evaluate(n=>n.blur());await pin(2).evaluate(n=>n.blur());
   await card.screenshot({path:path.join(out,`fan-on-${label}.png`)});
   if(w===1180)await q('#gc-plane').screenshot({path:path.join(out,'fan-on-map.png')});
  }
  await p.emulateMedia({reducedMotion:'reduce'});A.equal((await css(pin(0))).spin,'none');A.equal((await css(pin(0))).bg,lit);
  if(!wk&&w===390)await card.screenshot({path:path.join(out,'fan-reduced-motion-phone.png')});
  await p.emulateMedia({reducedMotion:'no-preference'});
  await pin(0).press('Enter');A.deepEqual((await results()).calls.at(-1),['fan','toggle',{entity_id:'fan.studio_fan'}]);
  A(await waitState(pin(0),'true'));await update({'fan.studio_fan':'off'});A(await waitState(pin(0),'false'));A.equal((await css(pin(0))).spin,'none');
  await update({'fan.studio_fan':'unavailable'});A(await pin(0).isDisabled());A(!(await on(pin(0))));A.equal((await css(pin(0))).border,'dashed');
  for(const [category,device,inactive] of [['climate','climate.studio_climate','off'],['media','media_player.studio_media','paused']]){
   const top=q(`#gc-categories [data-category=${category}]`);if(await top.isVisible())await top.click();else{await q('#gc-more').click();await q(`#gc-dialog [data-category=${category}]`).click();}
   const marker=q(`[data-open=${category}]`);A(await on(marker));A.equal((await css(marker)).bg,lit);await update({[device]:inactive});A(!(await on(marker)));
  }
  const tops=q('#gc-categories [data-category=lights]');if(await tops.isVisible())await tops.click();else{await q('#gc-more').click();await q('#gc-dialog [data-category=lights]').click();}
  await update({'fan.studio_fan':'on'},false);A(!(await on(pin(0))));A.equal((await css(pin(0))).spin,'none');A.equal(await q('.gc-fan-effect').count(),0);
  A((await results()).ws.every(s=>s==='genie_floorplan/get_home'));A.deepEqual(errors,[]);A.deepEqual(network,[]);
  console.log(`${wk?'WebKit':'Chromium'} ${w}×${h}: real pointer/touch + keyboard, HA-reported state, exact light disc, spinning fan/custom glyph, unrelated update, reduced motion, focus, extra domains, no false positives, unavailable/offline PASS`);await p.close();
 }}finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1);});
