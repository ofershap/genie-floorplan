const {chromium}=require('playwright-core'), assert=require('node:assert/strict'), fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const card=fs.readFileSync(path.join(__dirname,'../dist/genie-floorplan.js'));
const server=http.createServer((req,res)=>{if(req.url==='/card.js'){res.setHeader('Content-Type','application/javascript');return res.end(card);}res.end('<!doctype html><meta charset="utf-8"><genie-floorplan></genie-floorplan><script src="/card.js"></script>');});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1024,height:768}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install({time:new Date('2026-12-24T10:00:00Z')});
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.evaluate(()=>{
   const card=document.querySelector('genie-floorplan'),canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,64,64);const asset=canvas.toDataURL();
   const fixture={scene:{version:1,floors:[{id:'main',label:'Main',short:'Main',image:'art',rooms:[{id:'room',name:'Room',x:50,y:50,maskAsset:'mask'}]}]},assets:{art:asset,mask:asset},bindings:{lights:{room:'light.room'}}};
   const state={calls:0,actions:0,mode:'fail',ping:'ok',fixture};
   const connection={connected:true,ping:()=>state.ping==='hang'?new Promise(()=>{}):Promise.resolve()};
   const hass={user:{id:'test-user'},connection,connected:true,states:{'light.room':{state:'on',attributes:{supported_color_modes:['brightness'],brightness:255}}},callService:()=>{state.actions++;return Promise.resolve()},callWS:()=>{state.calls++;if(state.mode==='hang')return new Promise(()=>{});if(state.mode==='denied')return Promise.reject({code:'unauthorized'});if(state.mode==='fail')return Promise.reject(new Error('transient'));return Promise.resolve(fixture)}};
   window.test={card,state,hass,connection};
   card.setConfig({home:'test'});card.hass=hass;
  });
  const status=()=>page.evaluate(()=>({map:!!test.card.shadowRoot.querySelector('main'),online:test.card._canAct(),calls:test.state.calls,failed:test.card._failureSince!==null,terminal:test.card._terminal,attempted:test.card._attempted}));
  const step=async ms=>{await page.clock.runFor(ms);await page.evaluate(()=>Promise.resolve());};
  await step(100);assert.equal((await status()).map,false);assert.equal((await status()).calls,1);
  await page.evaluate(()=>test.state.mode='ok');await step(5200);assert.equal((await status()).map,true);assert.equal((await status()).online,true);
  await page.evaluate(()=>{test.hass.connected=false;test.connection.connected=false;test.card.hass=test.hass;});
  assert.equal((await status()).map,true);assert.equal((await status()).online,false);
  await page.evaluate(()=>{test.hass.connected=true;test.connection.connected=true;test.state.mode='hang';test.card.hass=test.hass;});
  await step(13000);assert.equal((await status()).map,true);assert.equal((await status()).online,false);assert.equal((await status()).attempted,false);
  await page.evaluate(()=>test.state.mode='ok');await step(6000);assert.equal((await status()).online,true);
  await page.evaluate(()=>{test.state.ping='hang';test.state.mode='hang';test.card._nextPing=0;});
  await step(15000);assert.equal((await status()).online,false);assert.equal((await status()).map,true);
  await page.evaluate(()=>{test.state.mode='ok';test.state.ping='ok';});await step(20000);assert.equal((await status()).online,true);
  const log=await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('genie.diagnostics.v2.')).map(k=>localStorage.getItem(k)).join(' '));
  for(const event of ['Recovery load failed','Recovery retry','Recovery succeeded','Recovery load timeout','Recovery heartbeat failed'])assert(log.includes(event),event);
  await page.evaluate(()=>{test.hass.connected=false;test.card.hass=test.hass;test.hass.connected=true;test.state.mode='denied';test.card.hass=test.hass;});
  await step(100);const denied=await status();assert.equal(denied.map,false);assert.equal(denied.online,false);assert.equal(denied.terminal,true);await step(35000);assert.equal((await status()).calls,denied.calls);
  assert.deepEqual(errors,[]);
  console.log('Recovery: transient error, hung load, reconnect, heartbeat, diagnostic history, authentication denial OK');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
