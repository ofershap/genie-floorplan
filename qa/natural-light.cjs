const {chromium,webkit}=require('playwright-core'), A=require('node:assert/strict'), path=require('node:path'), fs=require('node:fs');
const repo=path.resolve(__dirname,'..'), shots=process.env.GENIE_QA_SHOTS||path.join(repo,'qa-output');fs.mkdirSync(shots,{recursive:true});
const fixture=JSON.parse(fs.readFileSync(path.join(repo,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
fixture.scene.floors[0].shutters=[{id:'west-shade',name:'תריס מערבי',x:42,y:12,width:11,height:4}];
fixture.scene.floors[0].placements=[{id:'vent',name:'Fixture vent',x:14,y:85,effect:[16,79],kind:'fan',icon:'fan'},{id:'placed-light',name:'Fixture dimmer',x:85,y:85,effect:[83,77],kind:'light',icon:'light'}];
const bindings={placements:{vent:'switch.fixture_vent','placed-light':'light.fixture_placed'},lights:{lounge:'light.fixture_lounge',kitchen:'switch.fixture_kitchen',dining:'light.fixture_dining'},shutters:{'west-shade':'cover.fixture_west'},devices:{lounge:['climate.fixture_lounge']}};
const states={'switch.fixture_vent':{state:'on',attributes:{}},'light.fixture_placed':{state:'off',attributes:{supported_color_modes:['brightness'],brightness:170}},'light.fixture_lounge':{state:'on',attributes:{brightness:200,supported_color_modes:['brightness']}},'switch.fixture_kitchen':{state:'off',attributes:{}},'light.fixture_dining':{state:'on',attributes:{brightness:165,supported_color_modes:['rgb'],rgb_color:[36,75,211]}},'cover.fixture_west':{state:'open',attributes:{current_position:73,supported_features:15}},'climate.fixture_lounge':{state:'cool',attributes:{}}};
const hold=async (p,loc)=>{const r=await loc.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.waitForTimeout(560);await p.mouse.up();};
(async()=>{
 const wk=process.env.GENIE_NATURAL_WEBKIT==='1', b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
 try{for(const [width,height] of [[1440,900],[1024,768],[390,650],[320,590]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:width<500,offline:true});p.setDefaultTimeout(5000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.setContent('<style>body{margin:0;background:#1b1d21;padding:12px;--primary-text-color:#eee;--secondary-text-color:#c4ccd2;--card-background-color:#262a2f;--primary-color:#89caff;--divider-color:#50575d}</style><genie-floorplan></genie-floorplan>');await p.addScriptTag({path:path.join(repo,'dist/genie-floorplan.js')});
  await p.evaluate(({fixture,bindings,states})=>{const e=document.querySelector('genie-floorplan'),f=window.testLight={services:[],entityEvents:[],h:{states,language:'he',user:{id:'fixture'},connection:{},connected:true}};
   f.h.callWS=async()=>({...fixture,bindings});f.refresh=()=>{e.hass={...f.h};};f.h.callService=async(...x)=>f.services.push(x);document.addEventListener('hass-more-info',e=>f.entityEvents.push(e.detail.entityId));e.setConfig({home:'fictional',home_name:'בית לדוגמה'});f.refresh();
  },{fixture,bindings,states});
  const c=p.locator('genie-floorplan'),q=s=>c.locator(s), lounge=q('[data-tap-light][data-key="0"]'), kitchen=q('[data-tap-light][data-key="1"]'), d=q('[data-room-mask="dining"]');
  await q('#art').evaluate(i=>i.decode());await lounge.waitFor();A.equal(await q('.gc').evaluate(x=>getComputedStyle(x).backgroundColor),'rgba(0, 0, 0, 0)');A.equal(await q('.gc-stage').evaluate(x=>getComputedStyle(x).backgroundColor),'rgba(0, 0, 0, 0)');A.equal(await lounge.getAttribute('aria-pressed'),'true');A.equal(await kitchen.getAttribute('aria-pressed'),'false');
  const mask=kind=>q(`[data-room-mask="${kind}"]`), opacity=(kind,i)=>mask(kind).locator('i').nth(i).evaluate(i=>parseFloat(getComputedStyle(i).opacity));
  A.equal(await opacity('lounge',0),0);A.equal(await opacity('lounge',1),0);A.equal(await opacity('kitchen',0),.5);A.equal(await opacity('kitchen',1),0);A.equal(await d.evaluate(el=>el.style.getPropertyValue('--gc-tint')),'rgb(36 75 211)');
  await p.evaluate(()=>{delete testLight.h.states['light.fixture_dining'].attributes.rgb_color;testLight.refresh();});await p.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('genie-floorplan').shadowRoot.querySelector('[data-room-mask=dining] i:last-child')).opacity)===0);A.equal(await opacity('dining',1),0);
  await q('.gc').screenshot({path:path.join(shots,`natural-adjacent-a-${width}.png`)});
  const services=()=>p.evaluate(()=>testLight.services);
  if(width<500){const box=await lounge.boundingBox();await p.touchscreen.tap(box.x+40,box.y+box.height/2);}else await lounge.click();A.deepEqual(await services(),[['light','toggle',{entity_id:'light.fixture_lounge'}]]);A(await q('#gc-dialog').isHidden());
  await hold(p,lounge);A(await q('#gc-dialog').isVisible());A(await q('#gc-light-range').isVisible());A.equal((await services()).length,1);await q('#gc-dismiss').click();
  await hold(p,kitchen);A(await q('#gc-dialog').isHidden());A.equal((await services()).length,1);await kitchen.press('Enter');A.deepEqual((await services()).at(-1),['switch','toggle',{entity_id:'switch.fixture_kitchen'}]);A(await q('#gc-dialog').isHidden());
  if(width===390&&!wk){const r=await lounge.boundingBox(),t={x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)},cdp=await p.context().newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[t]});await p.waitForTimeout(550);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});A(await q('#gc-dialog').isVisible(),'long touch should open');A.equal((await services()).length,2);await q('#gc-dismiss').click();}
  const r=await lounge.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width+35,r.y+r.height/2,{steps:3});await p.mouse.move(r.x+r.width/2,r.y+r.height/2,{steps:3});await p.mouse.up();A.equal((await services()).length,2);
  await p.evaluate(()=>{const r=document.querySelector('genie-floorplan').shadowRoot;window.beforeLightNode=r.querySelector('[data-room-mask=lounge]');testLight.h.states['light.fixture_lounge'].state='off';testLight.h.states['switch.fixture_kitchen'].state='on';testLight.refresh();});
  A.equal(await mask('lounge').locator('i').first().evaluate(i=>getComputedStyle(i).transitionDuration),'0.35s');
  await p.waitForFunction(()=>document.querySelector('genie-floorplan').shadowRoot.querySelector('[data-room-mask=lounge]')===window.beforeLightNode);
  await p.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('genie-floorplan').shadowRoot.querySelector('[data-room-mask=lounge] i:first-child')).opacity)===.5&&parseFloat(getComputedStyle(document.querySelector('genie-floorplan').shadowRoot.querySelector('[data-room-mask=kitchen] i:first-child')).opacity)===0);A.equal(await opacity('lounge',0),.5);A.equal(await opacity('kitchen',0),0);A.equal(await opacity('kitchen',1),0);await q('.gc').screenshot({path:path.join(shots,`natural-adjacent-b-${width}.png`)});
  if(width===1440){
   const coords=await q('#art').boundingBox(), frame=await q('.gc').boundingBox();coords.x-=frame.x;coords.y-=frame.y;const p1=[.393,.340],p2=[.742,.326];fs.writeFileSync(path.join(shots,'pixel-probe.json'),JSON.stringify({coords,p1,p2}));
   await p.evaluate(()=>{const r=document.querySelector('genie-floorplan').shadowRoot;r.querySelector('#gc-lights').style.visibility='hidden';});await q('.gc').screenshot({path:path.join(shots,'natural-art-reference.png')});await p.evaluate(()=>document.querySelector('genie-floorplan').shadowRoot.querySelector('#gc-lights').style.visibility='');
  }
  await q('[data-open=cover]').first().click();A(await q('#gc-dialog').isVisible());A.equal((await services()).length,2);await q('#gc-dismiss').click();
  if(width<=720){await q('#gc-more').click();await q('#gc-dialog [data-category=climate]').click();}else await q('#gc-categories [data-category=climate]').click();
  await q('[data-open=climate]').first().click();A(await q('[data-device]').isVisible());A.equal((await services()).length,2);await q('#gc-dismiss').click();
  if(width<=720){await q('#gc-more').click();await q('#gc-dialog [data-category=lights]').click();}else await q('#gc-categories [data-category=lights]').click();
  const vent=q('[data-placement="0"]'), dimmer=q('[data-placement="1"]');await vent.waitFor();
  A.equal(await q('#gc-effects .gc-fan-effect').count(),1);A.equal(await q('#gc-effects .gc-point-glow').count(),0);
  await hold(p,vent);A.equal((await services()).length,2);await vent.click();A.deepEqual((await services()).at(-1),['switch','toggle',{entity_id:'switch.fixture_vent'}]);
  await hold(p,dimmer);A.equal((await services()).length,3);A.equal((await p.evaluate(()=>testLight.entityEvents)).at(-1),'light.fixture_placed');
  await p.evaluate(()=>{testLight.h.connected=false;testLight.refresh();});A.equal(await mask('lounge').getAttribute('data-light-state'),'unknown');A.deepEqual(errors,[]);console.log(JSON.stringify({browser:wk?'WebKit':'Chromium',width,height,status:'PASS'}));await p.close();
 }}finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
