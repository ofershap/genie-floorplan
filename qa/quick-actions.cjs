const {chromium,webkit}=require('playwright-core'), A=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), http=require('node:http');
const root=path.resolve(__dirname,'..'), shots=process.env.GENIE_QA_SHOTS||path.join(root,'qa-output');fs.mkdirSync(shots,{recursive:true});
const card=fs.readFileSync(path.join(root,'dist/genie-floorplan.js'));
const example=JSON.parse(fs.readFileSync(path.join(root,'dist/genie-floorplan-demo.js'),'utf8').split('\n')[0].slice(14,-1));
const styles=`<meta name="viewport" content="width=device-width,initial-scale=1"><style>html{color-scheme:dark;background:#17181b;color:#f5f4ef;font:14px system-ui,sans-serif;--primary-text-color:#f5f4ef;--secondary-text-color:#abb4b1;--card-background-color:#232b2c;--primary-color:#9cc7bf;--divider-color:#424749}body{margin:0}genie-floorplan{--genie-card-height:100dvh}</style>`;
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');if(u.pathname==='/card.js'){res.setHeader('Content-Type','application/javascript');return res.end(card);}res.setHeader('Content-Type','text/html; charset=utf-8');res.end(styles+(u.pathname==='/fixture'?'<genie-floorplan></genie-floorplan><script src="/card.js"></script>':u.pathname==='/editor'?'<genie-floorplan-editor></genie-floorplan-editor><script src="/card.js"></script>':'<h1>Fictional Home Assistant dashboard</h1>'));});
const budgets=[[1440,900],[1024,768],[820,1180],[390,650],[320,590]], browserName=process.env.GENIE_QUICK_WEBKIT==='1'?'webkit':'chromium';
const frame=(p,label)=>p.screenshot({path:path.join(shots,`${browserName}-${label}.png`)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const at=`http://127.0.0.1:${server.address().port}`;
 const b=browserName==='webkit'?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
 try{
 for(const [width,height] of budgets){
  const p=await b.newPage({viewport:{width,height},hasTouch:width<600,reducedMotion:'reduce'});p.setDefaultTimeout(5000);const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(`${at}/fixture`);
  await p.evaluate(f=>{
   const c=document.querySelector('genie-floorplan'), states={}, lights={};
   for(const floor of f.scene.floors)for(const r of floor.rooms){const id=`light.fixture_${r.id}`;lights[r.id]=id;states[id]={state:r.demoOn?'on':'off',attributes:{supported_color_modes:['brightness'],brightness:150}};}
   const scene='scene.evening', script='script.reading';
   states[scene]={state:'scening',attributes:{friendly_name:'תאורת ערב'}};
   states[script]={state:'off',attributes:{friendly_name:'תסריט קריאה'}};
   const entries=[scene,{entity:script,name:'מצב קריאה',icon:'light'}];
   for(let i=2;i<8;i++){const entity=`script.example_${i}`;entries.push({entity,name:`פעולה לדוגמה ${i+1} עם שם ארוך`,icon:'script'});states[entity]={state:i===7?'unavailable':'off',attributes:{}};}
   f.scene.floors[0].shutters=[{id:'north-shade',name:'North shade',x:55,y:19,width:11,height:5}];
   states['cover.north']={state:'opening',attributes:{current_position:35}};
   states['cover.east']={state:'open',attributes:{}};
   states['cover.south']={state:'closed',attributes:{current_position:0}};
   states['cover.west']={state:'unavailable',attributes:{current_position:80}};
   window.fx={art:f,c,states,calls:[],bindings:{lights,scenes:{main:entries},shutters:{'north-shade':'cover.north'},covers:{upper:'cover.east',lower:'cover.west'},devices:{[f.scene.floors[0].rooms[0].id]:['cover.north','cover.south']}}};
   const fx=window.fx;
   fx.h={states,user:{id:'test-member',is_admin:false},panels:{lovelace:{component_name:'lovelace'}},connection:{},connected:true,language:'he',callWS:async m=>{if(m.type==='genie_floorplan/run_script'){fx.calls.push(['script-ws',m.type,m]);return;}return {...f,bindings:fx.bindings};},callService:async(d,s,o)=>{fx.calls.push([d,s,o]);}};
   c.setConfig({home:'fixture',...(innerWidth===390?{home_path:'/dashboard-main/overview?keep=yes#entry'}:innerWidth===320?{home_path:'//wrong.invalid/'}:{})});c.hass=fx.h;
  },example);
  const q=s=>p.locator('genie-floorplan').locator(s);await q('#art').evaluate(o=>o.decode());
  const footer=q('#gc-bottom');const m=await footer.evaluate(e=>{const r=e.getBoundingClientRect(), S=e.getRootNode();return {row:r.height,transparent:getComputedStyle(e).backgroundColor, scroll:e.scrollWidth>e.clientWidth, doc:document.documentElement.scrollHeight>innerHeight, hits:[...e.querySelectorAll('button')].filter(b=>b.offsetWidth).map(b=>{const x=b.getBoundingClientRect();return [b.dataset.scene||'more',x.width,x.height,b.disabled||b.contains(S.elementFromPoint(x.left+x.width/2,x.top+x.height/2))]})}});
  A.equal(m.transparent,'rgba(0, 0, 0, 0)');A(m.row<=45&&!m.scroll&&!m.doc,JSON.stringify({width,height,m}));A(m.hits.every(x=>x[1]>=44&&x[2]>=44&&x[3]),JSON.stringify({width,height,m}));A.equal(m.hits.length,width<=350?3:width<=540?4:width<=820?6:8);
  const shade=q('[data-count=shade]');A.match(await shade.textContent(),/2פתוחים/);A.match(await shade.getAttribute('aria-label'),/לפחות חלקית/);A.equal(await q('[data-count=light] svg').evaluate(e=>getComputedStyle(e).color),'rgb(255, 211, 78)');
  A.equal(await q('[data-scene="1"] bdi').textContent(),'מצב קריאה');A.match(await q('[data-scene="1"] svg path').getAttribute('d'),/M8 14a6/);
  await frame(p,`${width}x${height}-bar`);
  await q('[data-scene="1"]').click();
  A.equal(await q('#gc-dialog-label').innerText(),'האם להפעיל תרחיש ״מצב קריאה״?');
  await frame(p,`confirm-${width}`);
  await q('#gc-cancel-shortcut').click();
  await q('[data-scene="0"]').click();await p.keyboard.press('Escape');
  A.deepEqual(await p.evaluate(()=>fx.calls),[]);
  for(const index of [0,1]){
    await q(`[data-scene="${index}"]`).click();
    A.equal(await p.evaluate(()=>fx.calls.length),index);
    await q('#gc-run-shortcut').click();
  }
  A.deepEqual(await p.evaluate(()=>fx.calls),[['scene','turn_on',{entity_id:'scene.evening'}],['script-ws','genie_floorplan/run_script',{type:'genie_floorplan/run_script',home_id:'fixture',floor_id:'main',entity_id:'script.reading'}]]);
  if(width<=820){await q('.gc-more-actions').click();A.equal(await q('.gc-shortcut-list button').count(),8);A(await q('.gc-shortcut-list button').last().isDisabled());if(width===390)await frame(p,'390x650-all-actions');await q('.gc-shortcut-list [data-scene="6"]').click();A.equal(await p.evaluate(()=>fx.calls.length),2);await q('#gc-run-shortcut').click();A.equal(await p.evaluate(()=>fx.calls.at(-1)[2].entity_id),'script.example_6');}
  await p.evaluate(()=>{for(const [id,v] of Object.entries(fx.states))if(id.startsWith('light.'))v.state='off';fx.c.hass={...fx.h};});A.equal(await q('[data-count=light][data-lit]').count(),0);
  await p.evaluate(()=>{fx.c.hass={...fx.h,connected:false};});A.match(await shade.textContent(),/–פתוחים/);A(await q('#gc-bottom [data-scene="1"]').isDisabled());
  await p.evaluate(()=>{fx.c.hass={...fx.h};});
  const oldCalls=await p.evaluate(()=>fx.calls.length);
  if(width===1024){await q('#gc-fullscreen').click();await p.waitForFunction(()=>document.querySelector('genie-floorplan').shadowRoot.querySelector('.gc').dataset.gcView!=='');}
  await q('#gc-more').click();A.equal(await q('#gc-return-home').textContent(),'חזרה לתפריט הבית');A.equal(await p.evaluate(()=>fx.h.user.is_admin),false);
  if(width===390)await frame(p,'390x650-home-menu');
  const expected=width===390?'/dashboard-main/overview': '/lovelace';
  const prior=await p.evaluate(()=>fx.calls.length);A.equal(prior,oldCalls);
  await Promise.all([p.waitForURL(u=>u.pathname===expected&&u.searchParams.has('disable_km')),q('#gc-return-home').click()]);
  if(width===390){A.equal(new URL(p.url()).searchParams.get('keep'),'yes');A.equal(new URL(p.url()).hash,'#entry');}
  A.deepEqual(errors,[]);await p.close();console.log(`${browserName} ${width}x${height}: bounded accessible bar, exact scene/script services, state counts, offline blocking, non-admin same-origin navigation`);
 }
 const p=await b.newPage({viewport:{width:1024,height:768}});p.setDefaultTimeout(5000);await p.goto(`${at}/editor`);
 await p.evaluate(f=>{
   const editor=document.querySelector('genie-floorplan-editor');f.bindings={scenes:{main:['scene.evening']}};
   const fx=window.fx={editor,home:f,rev:'a'.repeat(64),calls:[]};
   fx.h={user:{id:'test-admin',is_admin:true},connected:true,connection:{},language:'he',states:{'scene.evening':{state:'scening',attributes:{friendly_name:'תאורת ערב'}},'script.reading':{state:'off',attributes:{friendly_name:'תסריט קריאה'}},'switch.deny':{state:'off',attributes:{}}},callService:()=>{throw Error('The editor must not run a shortcut');},callWS:async m=>{fx.calls.push(m.type);if(m.type.endsWith('/get_editable'))return {home:fx.home,revision:fx.rev,viewer_ids:[]};if(m.type.endsWith('/get_viewers'))return {options:[]};if(m.type.endsWith('/save_home')){fx.home=m.home;fx.rev='b'.repeat(64);return {revision:fx.rev};}return {};}};
   editor.setConfig({home:'fixture',language:'he'});editor.hass=fx.h;
 },example);
 const q=s=>p.locator('genie-floorplan-editor').locator(s);
 const floor=async()=>{await q('#ve-settings-button').click();if(await q('#ve-floor-settings').getAttribute('open')===null)await q('#ve-floor-settings summary').click();};
 await floor();A.equal(await q('#ve-quick-select option[value="switch.deny"]').count(),0);
 await q('#ve-quick-select').selectOption('script.reading');await q('#add-scenes').click();await q('#quick-name-1').fill('מצב קריאה');await q('#quick-icon-1').selectOption('light');await q('#quick-up-1').click();
 A.equal(await q('#quick-name-0').inputValue(),'מצב קריאה');await q('#ve-quick-editor').scrollIntoViewIfNeeded();await frame(p,'1024x768-editor');
 await q('#ve-close-settings').click();await q('#save').click();await q('#messages').getByText(/השינויים נשמרו ב/).waitFor();
 A.deepEqual(await p.evaluate(()=>fx.home.bindings.scenes.main),[{entity:'script.reading',name:'מצב קריאה',icon:'light'},'scene.evening']);
 await p.evaluate(()=>fx.editor.setConfig({home:'fixture',language:'he'}));await floor();A.equal(await q('#quick-name-0').inputValue(),'מצב קריאה');A.equal(await q('#quick-icon-0').inputValue(),'light');A.equal(await q('.ve-quick-id').last().textContent(),'scene.evening');
 console.log(`${browserName} editor: mixed entity picker, name, icon, order, unchanged legacy scene string, exact save/reload, no real commands`);await p.close();
 }finally{await b.close();server.close();}
})().catch(e=>{server.close();console.error(e);process.exitCode=1});
