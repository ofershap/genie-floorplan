const {chromium}=require('playwright-core'), assert=require('node:assert/strict'), fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const card=fs.readFileSync(path.join(__dirname,'../dist/genie-floorplan.js'));
const server=http.createServer((req,res)=>{if(req.url==='/card.js'){res.setHeader('Content-Type','application/javascript');return res.end(card);}res.end('<!doctype html><meta charset="utf-8"><genie-floorplan></genie-floorplan><script src="/card.js"></script>');});
// Mounts the real card against a synthetic house in Wall tablet mode. callWS fails, hangs or succeeds on demand.
async function setup(page,failAlways=false){
  await page.evaluate(failAlways=>{
    const card=document.querySelector('genie-floorplan'),canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,64,64);const asset=canvas.toDataURL();
    const fixture={scene:{version:1,floors:[{id:'main',label:'Main',short:'Main',image:'art',rooms:[{id:'room',name:'Room',x:50,y:50,maskAsset:'mask'}]}]},assets:{art:asset,mask:asset},bindings:{lights:{room:'light.room'}}};
    const state={calls:0,actions:0,mode:failAlways?'fail':'fail',ping:'ok',fixture};
    const connection={connected:true,ping:()=>state.ping==='hang'?new Promise(()=>{}):Promise.resolve()};
    const hass={user:{id:'test-user'},connection,connected:true,states:{'light.room':{state:'on',attributes:{supported_color_modes:['brightness'],brightness:255}}},callService:()=>{state.actions++;return Promise.resolve()},callWS:()=>{state.calls++;if(state.mode==='hang')return new Promise(()=>{});if(state.mode==='denied')return Promise.reject({code:'unauthorized'});if(state.mode==='fail')return Promise.reject(new Error('transient'));return Promise.resolve(fixture)}};
    localStorage.setItem(genieDisplayKey(['test-user','test']),JSON.stringify({wall:true}));
    window.test={card,state,hass,connection};
    card.setConfig({home:'test'});card.hass=hass;
  },failAlways);
}
const status=page=>page.evaluate(()=>({map:!!test.card.shadowRoot.querySelector('main'),online:test.card._canAct(),calls:test.state.calls,failed:test.card._failureSince!==null,terminal:test.card._terminal,attempted:test.card._attempted,wall:test.card.shadowRoot.querySelector('main')?.hasAttribute('data-gc-wall')}));
const notice=page=>page.evaluate(()=>{const bar=test.card.shadowRoot.querySelector('.gc-recovery');return bar?{text:bar.firstChild.textContent,label:bar.lastChild.textContent,tag:bar.lastChild.tagName}:null});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1024,height:768}});
  const errors=[],navigations=[];page.on('pageerror',e=>errors.push(e.message));page.on('framenavigated',frame=>{if(frame===page.mainFrame())navigations.push(frame.url())});
  await page.clock.install({time:new Date('2026-12-24T10:00:00Z')});
  await page.goto('http://127.0.0.1:'+server.address().port);
  await setup(page);
  const step=async ms=>{await page.clock.runFor(ms);await page.evaluate(()=>Promise.resolve());};
  await step(100);assert.equal((await status(page)).map,false);assert.equal((await status(page)).calls,1);assert.equal(await notice(page),null);
  await page.evaluate(()=>test.state.mode='ok');await step(5200);assert.equal((await status(page)).map,true);assert.equal((await status(page)).online,true);assert.equal((await status(page)).wall,true);
  await page.evaluate(()=>{test.hass.connected=false;test.connection.connected=false;test.card.hass=test.hass;});
  assert.equal((await status(page)).map,true);assert.equal((await status(page)).online,false);
  await page.evaluate(()=>{test.hass.connected=true;test.connection.connected=true;test.state.mode='hang';test.card.hass=test.hass;});
  await step(13000);assert.equal((await status(page)).map,true);assert.equal((await status(page)).online,false);assert.equal((await status(page)).attempted,false);
  await page.evaluate(()=>test.state.mode='ok');await step(6000);assert.equal((await status(page)).online,true);
  await page.evaluate(()=>{test.state.ping='hang';test.state.mode='hang';test.card._nextPing=0;});
  await step(15000);assert.equal((await status(page)).online,false);assert.equal((await status(page)).map,true);
  // A failed recovery offers a reload on the card and never reloads the page on its own.
  await step(31000);
  const offered=await notice(page);assert(offered,'the card offers a reload');assert.match(offered.text,/Reload the page/);assert.equal(offered.label,'Reload page');assert.equal(offered.tag,'BUTTON');
  await step(60000);assert.deepEqual(await notice(page),offered,'the offer stays until someone acts');assert.equal(navigations.length,1,'the page never reloads by itself');
  await page.evaluate(()=>{test.state.mode='ok';test.state.ping='ok';});await step(35000);assert.equal((await status(page)).online,true);assert.equal(await notice(page),null,'the offer clears after recovery');
  const log=await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('genie.diagnostics.v2.')).map(k=>localStorage.getItem(k)).join(' '));
  for(const event of ['Recovery load failed','Recovery retry','Recovery succeeded','Recovery load timeout','Recovery heartbeat failed','Recovery reload offered'])assert(log.includes(event),event);
  await page.evaluate(()=>{test.hass.connected=false;test.card.hass=test.hass;test.hass.connected=true;test.state.mode='denied';test.card.hass=test.hass;});
  await step(100);const denied=await status(page);assert.equal(denied.map,false);assert.equal(denied.online,false);assert.equal(denied.terminal,true);await step(35000);assert.equal((await status(page)).calls,denied.calls);
  assert.equal(await notice(page),null,'an access denial never offers a reload');
  assert.deepEqual(errors,[]);
  // The button reloads the page when a person presses it.
  const press=await browser.newPage({viewport:{width:1024,height:768}});
  const pressed=[];press.on('framenavigated',frame=>{if(frame===press.mainFrame())pressed.push(frame.url())});
  await press.clock.install({time:new Date('2026-12-24T10:00:00Z')});
  await press.goto('http://127.0.0.1:'+server.address().port);
  await press.bringToFront();
  await setup(press,true);
  await press.clock.runFor(40000);await press.evaluate(()=>Promise.resolve());
  const bar=await notice(press);assert(bar,'the failing card offers a reload');
  await press.evaluate(()=>test.card.shadowRoot.querySelector('.gc-recovery button').click());
  await press.waitForEvent('framenavigated',{timeout:10000});
  assert.equal(pressed.length,2,'pressing the button reloads the page');
  console.log('Recovery: transient error, hung load, reconnect, heartbeat, diagnostic history, press-only reload offer, authentication denial OK');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
