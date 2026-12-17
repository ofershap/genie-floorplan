const {chromium,webkit}=require('playwright-core'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const repo=path.resolve(__dirname,'..'),shots=process.env.GENIE_QA_SHOTS||path.join(repo,'qa-output');fs.mkdirSync(shots,{recursive:true});
const fixture=JSON.parse(fs.readFileSync(path.join(repo,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
(async()=>{
 const wk=process.env.GENIE_EDITOR_WEBKIT==='1';const b=wk?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
 try{for(const [width,height] of [[1180,820],[844,390],[390,844],[320,590]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:width<500,offline:!wk,reducedMotion:'reduce'});p.setDefaultTimeout(6000);const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route(/^https?:/,r=>r.abort());
  await p.setContent('<style>body{margin:0;--primary-text-color:#f2f3f5;--secondary-text-color:#b9c6cc;--card-background-color:#262c30;--divider-color:#5b686e;--primary-color:#8bc5ff;background:#22272c}</style><genie-floorplan-editor></genie-floorplan-editor>');await p.addScriptTag({path:path.join(repo,'dist/genie-floorplan.js')});
  const pure=await p.evaluate(()=>{
   const row=(rect,x,y,hard=true)=>({rect,room:{x,y},hard});const a=row([25,10,60,45],40,20),b=row([35,35,80,75],65,60),c=row([80.8,38,92,71],87,60),d=row([10,10,30,45],18,25);
   const nested=row([35,15,55,30],45,23),aa=row([36,12,60,40],40,20),bad=row([12,12,24,25],17,20,false);
   return {dirs:veFixOptions(a,b,[a,b],true).map(x=>x.direction),nested:veFixOptions(a,nested,[a,nested],true).length,trimBlocked:veFixOptions(aa,b,[aa,bad,b,{rect:null}],true).length,snap:veFixOptions(c,b,[b,c],false).map(x=>x.direction),snapBlocked:veFixOptions(c,b,[b,c,row([80.3,48,80.7,55],80.5,50)],false).length,touch:veFixPairs([a,row([60,10,67,38],63,23)]).length,protected:veFixOptions(a,row([35,35,80,75],36,36),[a],true).length,hardOnly:veFixPairs([a,d,bad]).length};
  });
  A.deepEqual(pure,{dirs:['top'],nested:0,trimBlocked:0,snap:['right'],snapBlocked:0,touch:0,protected:0,hardOnly:1});
  await p.evaluate(({fixture,width})=>{
   const f=fixture.scene.floors[0],coords={lounge:[176,54,322,157],dining:[205,126,308,241],garden:[44,162,105,242],patio:[107,174,165,236],entry:[220,69,282,116]};
   for(const r of f.rooms){const c=document.createElement('canvas');c.width=480;c.height=320;const x=c.getContext('2d'),rect=coords[r.id];x.fillStyle='#fff';if(rect){const [l,t,z,b]=rect;x.fillRect(l,t,z-l,b-t);}else{x.beginPath();x.arc(350,86,30,0,Math.PI*2);x.fill();}fixture.assets[r.maskAsset]=c.toDataURL();}
   // Entry is contained in the existing lounge rectangle; the other anchor choice also cannot safely trim.
   const byId=Object.fromEntries(f.rooms.map(r=>[r.id,r]));byId.lounge.x=49;byId.lounge.y=29;byId.dining.x=52;byId.dining.y=65;byId.patio.x=28;byId.patio.y=65;byId.entry.x=54;byId.entry.y=27;
   fixture.bindings={lights:{lounge:'light.fixture_lounge',dining:'light.fixture_dining'}};
   const e=document.querySelector('genie-floorplan-editor'),test=window.F={e,ws:[],services:[],source:fixture};test.h={user:{id:'fixture-admin',is_admin:true},connection:{},connected:true,language:width<500?'he':'en',states:{'light.fixture_lounge':{state:'off',attributes:{}},'light.fixture_dining':{state:'off',attributes:{}}},callWS:async m=>{test.ws.push(m.type);if(m.type.endsWith('get_editable'))return {home:structuredClone(test.saved??fixture),revision:'fixture'};if(m.type.endsWith('save_home')){test.saved=structuredClone(m.home);return {revision:'saved'};}throw Error('Unexpected');},callService:(...a)=>test.services.push(a)};e.setConfig({home:'fiction'});e.hass=test.h;
  },{fixture,width});
  const editor=p.locator('genie-floorplan-editor'),q=s=>editor.locator(s),button=q('#ve-fix-overlap'),dlg=q('#ve-dialog-overlap'), apply=q('#ve-fix-apply'), pair=q('#ve-fix-pair');
  const selectPair=async(a,b)=>pair.selectOption({index:await pair.locator('option').evaluateAll((nodes,[a,b])=>nodes.findIndex(n=>n.textContent.includes(a)&&n.textContent.includes(b)),[a,b])});
  const draft=()=>p.evaluate(()=>F.e.draft), getCalls=()=>p.evaluate(()=>[F.ws,F.services]);
  await q('.ve-plane img').evaluate(i=>i.decode());const initial=await draft();const names=(...ids)=>ids.map(id=>initial.scene.floors[0].rooms.find(r=>r.id===id)).map(r=>r.name);
  const buttonBox=await button.boundingBox();A(buttonBox.height>=44&&buttonBox.x+buttonBox.width<=width+1);
  await button.press('Enter');await pair.waitFor();A(await dlg.isVisible());A.equal(await dlg.getAttribute('dir'),width<500?'rtl':'ltr');
  await selectPair(...names('lounge','dining'));await q('svg [data-role=proposed]').waitFor();A(await apply.isEnabled());
  if(width!==844&&!wk)await p.screenshot({path:path.join(shots,`fix-overlap-preview-${width}.png`)});
  await q('#ve-close-overlap').press('Escape');A(await dlg.isHidden());A.deepEqual(await draft(),initial);A.deepEqual(await getCalls(),[['genie_floorplan/get_editable'],[]]);
  await button.click();await pair.waitFor();await selectPair(...names('lounge','entry'));A(await apply.isDisabled());A((await dlg.innerText()).match(/manually|ידנית/));
  await selectPair(...names('lounge','dining'));await apply.click();A(await dlg.isHidden());const updated=await draft(),prev=initial.scene.floors[0].rooms.find(r=>r.id==='dining'),next=updated.scene.floors[0].rooms.find(r=>r.id==='dining');
  A.notEqual(updated.assets[next.maskAsset],initial.assets[prev.maskAsset]);A.equal(next.lightPolygon[0][1],157/320*100);A.deepEqual(next.polygon,prev.polygon);A.deepEqual([next.x,next.y],[prev.x,prev.y]);A.deepEqual(updated.bindings,initial.bindings);A.deepEqual(await getCalls(),[['genie_floorplan/get_editable'],[]]);
  await q('#ve-undo').click();A.deepEqual(await draft(),initial);await q('#ve-redo').click();A.deepEqual(await draft(),updated);
  await button.click();await pair.waitFor();A.equal(await pair.locator('option').evaluateAll((nodes,[a,b])=>nodes.some(n=>n.textContent.includes(a)&&n.textContent.includes(b)),names('lounge','dining')),false);
  await selectPair(...names('garden','patio'));A(await apply.isEnabled());if(width===1180&&!wk)await p.screenshot({path:path.join(shots,'fix-overlap-edge-snap.png')});await q('#ve-fix-cancel').click();A.deepEqual(await draft(),updated);
  await q('#save').click();await p.waitForFunction(()=>F.saved);await p.evaluate(()=>{F.e.hass={...F.h,connection:{}}});await q('.ve-plane img').evaluate(i=>i.decode());A.deepEqual(await draft(),updated);A.deepEqual(await getCalls(),[['genie_floorplan/get_editable','genie_floorplan/save_home','genie_floorplan/get_editable'],[]]);
  await q('#ve-sim').click();A(await button.isDisabled());await q('#ve-sim').click();await q('#ve-live').click();A(await button.isHidden());await q('#ve-live').press('Escape');A(await button.isVisible());A.deepEqual(errors,[]);
  console.log(`${wk?'WebKit':'Chromium'} ${width}x${height}: overlap/near-edge scan, safe proposal, contained skip, cancel, draft-only apply, undo/redo, save/reload, mode gating and no commands`);await p.close();
 }}finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
