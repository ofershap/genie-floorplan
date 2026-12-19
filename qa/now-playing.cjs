const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
 try{
 const p=await browser.newPage({viewport:{width:1024,height:768},offline:true,hasTouch:true});
 p.setDefaultTimeout(3000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.setContent('<style>body{margin:0;background:#252527}</style>');
 await p.addScriptTag({path:require('path').resolve(__dirname,'../dist/genie-floorplan.js')});
 await p.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=800;
  const art=canvas.toDataURL(),room={name:'Light',id:'lamp',x:20,y:20,maskAsset:'mask'};
  const placements=['lounge','patio'].map((id,i)=>({id,name:i?'Patio':'Lounge',x:30+i*15,y:40,effect:[30,40],kind:'auto',icon:'media'}));
  const f={id:'main',short:'1',label:'Main',image:'image',rooms:[room],placements};
  window.home={scene:{version:1,floors:[f]},assets:{image:art,mask:art},bindings:{lights:{},covers:{},shutters:{},devices:{},scenes:{},placements:{lounge:'media_player.lounge',patio:'media_player.patio'}}};
  window.calls=[];window.h={user:{id:'example',is_admin:true},connected:true,connection:{},states:{},
    callWS:async q=>{if(q.home)window.home=structuredClone(q.home);return q.type.endsWith('get_home')?home:{home:structuredClone(home),revision:'a'}},
    callService:async(...args)=>calls.push(args)};
  window.state=(room,status)=>{h.states['media_player.'+room]={state:status,attributes:{friendly_name:room,media_title:'זה מתחיל בצעד',media_artist:'עדי אברהמי',supported_features:16433,media_duration:200,media_position:90}};if(window.card)card.hass={...h}};
  state('lounge','idle');state('patio','idle');
  window.mount=(editor=false)=>{const el=document.createElement(editor?'genie-floorplan-editor':'genie-floorplan');document.body.replaceChildren(el);el.setConfig({home:'demo',language:'he'});el.hass=h;if(!editor)window.card=el};
  mount(true);
 });
 const open=async()=>{await p.click('#ve-settings-button');if(!(await p.locator('#ve-player-pick').isVisible()))await p.click('#ve-player-settings summary')};
 await open();await p.click('#ve-player-pick');
 const rect=await p.locator('.ve-plane').boundingBox();
 await p.touchscreen.tap(rect.x+rect.width*.84,rect.y+rect.height*.88);
 await p.waitForSelector('.ve-music-preview');
 await p.click('#ve-undo');assert.equal(await p.locator('.ve-music-preview').count(),0);
 await p.click('#ve-redo');await open();
 await p.fill('#ve-player-settings input[type=number]:nth-of-type(1) >> nth=0','84');
 await p.locator('#ve-player-settings input').nth(1).fill('89');
 await p.click('#ve-player-set');await p.click('#save');
 await p.waitForFunction(()=>home.scene.floors[0].nowPlaying);
 assert.deepEqual(await p.evaluate(()=>home.scene.floors[0].nowPlaying),[84,89]);
 await p.evaluate(()=>{window.opened=[];document.addEventListener('hass-more-info',e=>opened.push(e.detail.entityId));mount()});
 const player=p.locator('#gc-player');await player.waitFor();
 assert.match(await player.innerText(),/Lounge/);
 await p.tap('.np-info');
 assert.deepEqual(await p.evaluate(()=>opened),['media_player.lounge']);
 await p.evaluate(()=>state('lounge','playing'));
 assert.match(await player.innerText(),/זה מתחיל/);
 if(process.env.SHOTS)await player.screenshot({path:'/tmp/single.png'});
 await p.tap('[data-np=pause]');await p.tap('[data-np=previous]');await p.tap('[data-np=next]');
 await p.evaluate(()=>state('lounge','paused'));await p.tap('[data-np=play]');
 await p.evaluate(()=>{state('lounge','playing');state('patio','playing')});
 assert.equal(await p.locator('.np-row').count(),2);
 if(process.env.SHOTS)await player.screenshot({path:'/tmp/double.png'});
 await p.locator('[data-np=pause]').last().tap();
 assert.deepEqual(await p.evaluate(()=>calls.map(x=>x[1])),['media_pause','media_previous_track','media_next_track','media_play','media_pause']);
 assert.equal(await p.evaluate(()=>calls.at(-1)[2].entity_id),'media_player.patio');
 await p.tap('.np-size');assert.equal(await p.locator('.np-actions').count(),0);
 await p.setViewportSize({width:390,height:700});await p.tap('.np-size');
 const box=await player.boundingBox();assert(box.x>=0&&box.x+box.width<=391);
 await p.evaluate(()=>{card.hass={...h,connected:false}});
 assert.equal(await p.locator('.np-actions button:enabled').count(),0);
 assert.deepEqual(errors,[]);console.log('Now playing OK');
 }finally{await browser.close()}
})();
