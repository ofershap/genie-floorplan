const {chromium}=require('playwright-core'),A=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const shots=process.env.GENIE_QA_SHOTS||path.resolve(__dirname,'../qa-output');fs.mkdirSync(shots,{recursive:true});
(async()=>{
  const input=JSON.parse(fs.readFileSync(0,'utf8'));
  const {base}=input;A(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
  const chrome=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});
  try{
    for(const role of ['admin','member','denied']){
      const ctx=await chrome.newContext({viewport:{width:1024,height:768},locale:'en-US'});
      // The fixture sends only ephemeral test credentials, never uses a real login.
      await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
      await ctx.addInitScript(({base, pair})=>{if(location.origin===base)localStorage.setItem('hassTokens',JSON.stringify({...pair,hassUrl:base,clientId:base+'/',expires_in:1800,expires:Date.now()+1_500_000}));},{base,pair:input[role]});
      const p=await ctx.newPage();p.on('pageerror',e=>console.error('Frontend JS error',e.message.slice(0,180)));p.on('response',r=>{if(r.status()>=400)console.error('Frontend HTTP',r.status(),new URL(r.url()).pathname)});p.on('websocket',w=>{w.on('socketerror',e=>console.error('Frontend WebSocket failed'));const commands=new Map();w.on('framesent',f=>{try{const x=JSON.parse(f.payload);if(Number.isInteger(x.id))commands.set(x.id,x.type)}catch{}});w.on('framereceived',f=>{try{const r=JSON.parse(f.payload);for(const x of Array.isArray(r)?r:[r]){if(x.type?.startsWith('auth'))console.error('Frontend auth handshake',x.type);if(x.success===false)console.error('Frontend denied',commands.get(x.id),x.error?.code,x.error?.message?.slice(0,100))}}catch{}})});await p.goto(base+'/synthetic-fixture/proof',{waitUntil:'domcontentloaded'});
      const card=p.locator('genie-floorplan');
      try{
        if(role==='denied'){
          await card.getByText('You do not have permission to view this floorplan.').waitFor({timeout:15000});
          A.equal(await card.locator('#art').count(),0);
          await p.screenshot({path:path.join(shots,'v011-denied-member.png'),animations:'disabled'});
          await p.goto(base+'/synthetic-fixture/editor',{waitUntil:'domcontentloaded'});
          await p.locator('genie-floorplan-editor').getByText('A Home Assistant administrator is required to edit this floorplan.').waitFor({timeout:12000});

        }else if(role==='member'){
          await card.locator('#art').evaluate(x=>x.decode());
          if(input.kiosk){
            const initWall=async()=>{await card.locator('#gc-more').click();await card.locator('#gc-display-settings').click();await card.locator('#gc-display-wall').check();await card.locator('#gc-display-hide').uncheck();await card.locator('#gc-dismiss').click();};
            const dimensions=()=>card.locator('.gc').evaluate(x=>{const b=x.getBoundingClientRect();return {top:b.top,height:b.height,width:b.width,bottom:b.bottom,viewport:visualViewport.height};});
            await p.goto(base+'/synthetic-fixture/proof?disable_km',{waitUntil:'domcontentloaded'});await card.locator('#art').evaluate(x=>x.decode());
            await initWall();await p.waitForTimeout(400);const standard=await dimensions();await p.screenshot({path:path.join(shots,'ha-wall-kiosk-off.png')});
            await p.goto(base+'/synthetic-fixture/proof',{waitUntil:'domcontentloaded'});await card.locator('#art').evaluate(x=>x.decode());
            await p.waitForFunction(()=>{const c=document.querySelector('home-assistant');return Boolean(c&&document.documentElement.scrollHeight<innerHeight*1.3);});
            await p.waitForTimeout(650);const kiosk=await dimensions();await p.screenshot({path:path.join(shots,'ha-wall-kiosk-on.png')});
            console.log('Real HA member with Kiosk Mode disabled and enabled',JSON.stringify({standard,kiosk}));
            A(kiosk.top<standard.top-20&&kiosk.height>standard.height+20,JSON.stringify({standard,kiosk}));
            A(Math.abs(standard.bottom-standard.viewport)<3&&Math.abs(kiosk.bottom-kiosk.viewport)<3);
          }
          await card.locator('[data-open=room]').first().press('Shift+F10');
          await card.getByRole('button',{name:/Synthetic entry lock/}).waitFor({timeout:8000});
          await p.screenshot({path:path.join(shots,'v011-permitted-member.png'),animations:'disabled'});
          await p.goto(base+'/synthetic-fixture/permissions',{waitUntil:'domcontentloaded'});
          const editor=p.locator('genie-floorplan-editor');
          await editor.getByText('A Home Assistant administrator is required to edit this floorplan.').waitFor({timeout:12000});
          A.equal(await editor.locator('#viewer-panel,.ve-plane img,#import-package,#export-package').count(),0);
          await p.goto(base+'/synthetic-fixture/imported-reader',{waitUntil:'domcontentloaded'});
          await card.getByText('You do not have permission to view this floorplan.').waitFor({timeout:12000});
        }else{
          await card.locator('#art').waitFor({timeout:15000});
          await card.locator('#art').evaluate(x=>x.decode());
          const setup=p.locator('dialog-http-pending-config').getByRole('button',{name:'Confirm',exact:true});
          if(await setup.isVisible())await setup.click({timeout:4000});
          const marker=card.locator('[data-open=room]').first();
          for(let attempt=0;attempt<3;attempt++){
            const r=await marker.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.waitForTimeout(560);await p.mouse.up();
            try{await card.getByRole('button',{name:/Synthetic entry lock/}).waitFor({timeout:3000});break;}catch(e){if(attempt===2)throw e;}
          }
          await card.getByRole('button',{name:/Synthetic entry lock/}).click({timeout:8000});
          const dialog=p.locator('ha-more-info-dialog');
          await dialog.getByText('Synthetic entry lock',{exact:true}).first().waitFor({timeout:10000});
          await dialog.getByText('Locked',{exact:true}).first().waitFor({state:'visible',timeout:5000});
          await p.screenshot({path:path.join(shots,'phase3-isolated-ha-native.png'),animations:'disabled'});
          await p.goto(base+'/synthetic-fixture/permissions',{waitUntil:'domcontentloaded'});
          const adminPanel=p.locator('genie-floorplan-editor');
          const liveTest=adminPanel.locator('#ve-live'), liveLounge=adminPanel.locator('[data-row="room:lounge"][data-what=control]');
          await adminPanel.locator('.ve-plane img').evaluate(x=>x.decode());
          A.equal(await liveTest.getAttribute('aria-pressed'),'false');
          await liveTest.click();
          A.equal(await liveLounge.getAttribute('data-sim-light'),'on');
          await liveLounge.click();
          await adminPanel.locator('[data-row="room:lounge"][data-sim-light="off"]').waitFor({timeout:6000});
          A.equal(await liveLounge.getAttribute('data-sim-light'),'off');
          await p.screenshot({path:path.join(shots,'isolated-ha-editor-live.png'),animations:'disabled'});
          await liveLounge.click();
          await adminPanel.locator('[data-row="room:lounge"][data-sim-light="on"]').waitFor();
          await liveTest.press('Escape');
          A.equal(await liveTest.getAttribute('aria-pressed'),'false');
          await adminPanel.locator('#ve-inventory').click();
          await adminPanel.locator('[data-test-device="light.fixture_probe"]').click();
          await adminPanel.locator('#ve-test-state').getByText('Off',{exact:true}).waitFor();
          await adminPanel.locator('#ve-test-on').click();
          await adminPanel.locator('#ve-test-state').getByText('On',{exact:true}).waitFor();
          await p.screenshot({path:path.join(shots,'isolated-ha-inventory-test.png'),animations:'disabled'});
          await adminPanel.locator('#ve-test-off').click();
          await adminPanel.locator('#ve-test-state').getByText('Off',{exact:true}).waitFor();
          await adminPanel.locator('#ve-test-back').click();
          await adminPanel.locator('[data-test-device="cover.fixture_west"]').click();
          await adminPanel.locator('#ve-test-native').click();
          await p.locator('ha-more-info-dialog').getByText('Fixture west',{exact:false}).first().waitFor({timeout:8000});
          await p.screenshot({path:path.join(shots,'isolated-ha-inventory-native-cover.png'),animations:'disabled'});
          await p.keyboard.press('Escape');
          A.equal(await adminPanel.locator('#draft-flag').textContent(),'');
          await adminPanel.locator('#ve-settings-button').click();await adminPanel.locator('#ve-package-settings summary').first().click();await adminPanel.locator('#viewer-panel summary').click();
          const permitted=adminPanel.getByRole('checkbox',{name:'Synthetic permitted member'});
          const denied=adminPanel.getByRole('checkbox',{name:'Synthetic denied member'});
          A(!(await permitted.isChecked())&&!(await denied.isChecked()));
          await permitted.check();
          const saveViewers=adminPanel.getByRole('button',{name:'Save viewers'});
          A(await saveViewers.isEnabled());await saveViewers.click();
          await adminPanel.getByText('Viewer permissions saved.').waitFor({timeout:6000});
          A(await permitted.isChecked()&&!(await denied.isChecked()));
          await p.screenshot({path:path.join(shots,'v011-admin-viewers.png'),animations:'disabled'});
          await p.setViewportSize({width:390,height:700});
          A(await adminPanel.locator('#viewer-panel').evaluate(e=>e.scrollWidth<=e.clientWidth+2));
          A(await permitted.isVisible());
          await p.screenshot({path:path.join(shots,'v011-admin-viewers-phone.png'),animations:'disabled'});
          await p.setViewportSize({width:1024,height:768});
          await p.goto(base+'/synthetic-fixture/editor',{waitUntil:'domcontentloaded'});
          const e=p.locator('genie-floorplan-editor'), draw=e.locator('#draw');
          await e.getByRole('button',{name:'Add floor',exact:true}).click({timeout:12000});
          await e.locator('#upload').setInputFiles(path.resolve(__dirname,'../art/genie-demo-main.png'));await e.locator('.ve-plane img').waitFor();await e.locator('#ve-add').click();
          await e.getByRole('button',{name:'Add room',exact:true}).click({timeout:5000});
          for(const [x,y] of [[.21,.24],[.56,.24],[.56,.65],[.21,.65]]){const b=await draw.boundingBox();await draw.click({position:{x:b.width*x,y:b.height*y}})}
          await e.getByRole('button',{name:'Apply shape'}).click();
          await e.locator('#ve-settings-button').click();await e.locator('#ve-room-settings summary').first().click();await e.locator('#ve-close-settings').click();
          const sheetToggle=e.locator('#ve-sheet');if(await sheetToggle.isVisible()&&(await sheetToggle.getAttribute('aria-expanded'))!=='true')await sheetToggle.click();
          await e.getByLabel('Room name').fill('Fictional room from HA editor');await e.getByLabel('Room name').press('Tab');
          await e.locator('#ve-settings-button').click();await e.getByLabel('Room light').selectOption('light.fixture');await e.locator('#ve-close-settings').click();
          await e.locator('#ve-inventory').click();
          await e.locator('[data-entity="light.fixture"][data-status="placed"]').click();
          A(await e.locator('.ve-control.is-selected').getAttribute('data-row').then(x=>x.startsWith('room:')));
          await e.locator('#save').click();
          await e.getByText('Saved to Home Assistant.',{exact:true}).waitFor({timeout:6000});
          await p.screenshot({path:path.join(shots,'phase4-isolated-ha-editor.png'),animations:'disabled'});
          await p.goto(base+'/synthetic-fixture/readback',{waitUntil:'domcontentloaded'});
          await p.locator('genie-floorplan').locator('#art').waitFor({timeout:12000});
          await p.locator('genie-floorplan').getByRole('button',{name:/Fictional room from HA editor/}).waitFor();

          await p.goto(base+'/synthetic-fixture/import-package',{waitUntil:'domcontentloaded'});
          const importer=p.locator('genie-floorplan-editor');
          await importer.locator('#ve-settings-button').click();await importer.locator('#ve-package-settings > summary').click();await importer.locator('#import-package').waitFor();
          const bad={name:'invalid.home.json',mimeType:'application/json',buffer:Buffer.from('{"viewer_ids":["fictional"]}')};
          await importer.locator('#import-package').setInputFiles(bad);
          await importer.locator('#messages').getByText(/אינו חבילת/).waitFor();
          await importer.locator('#import-package').setInputFiles(input.import_path);
          await importer.locator('#cancel-package').click();
          A.equal(await importer.locator('.ve-plane img').count(),0);
          await importer.locator('#import-package').setInputFiles(input.import_path);
          await p.screenshot({path:path.join(shots,'v012-import-confirmation-he.png'),animations:'disabled'});
          await importer.locator('#use-package').click();
          await importer.locator('.ve-plane img').evaluate(x=>x.decode());
          A.equal(await importer.locator('[data-row^="shade:"][data-what=control]').count(),2);await importer.locator('#ve-close-settings').click();await importer.locator('#ve-settings-button').click();await importer.locator('#ve-floor-settings > summary').click();
          await p.setViewportSize({width:390,height:760});
          await importer.locator('[data-edit-shutter="west-shutter"] summary').click();
          A(await importer.locator('.options :is(input,select,button,summary)').evaluateAll(es=>es.filter(e=>e.offsetWidth).every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1})));
          await p.evaluate(()=>scrollTo(0,0));
          await p.screenshot({path:path.join(shots,'v012-import-editor-he-phone.png'),fullPage:true,animations:'disabled'});
          await p.setViewportSize({width:1024,height:768});
          const downloaded=p.waitForEvent('download');await importer.locator('#export-package').click();
          const download=await downloaded; A.equal(download.suggestedFilename(),'genie-imported-fixture.home.json');
          const exported=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
          const source=JSON.parse(fs.readFileSync(input.import_path,'utf8'));
          A.deepEqual(exported.scene,source.scene);A.deepEqual(exported.assets,source.assets);A.deepEqual(exported.bindings.shutters,source.bindings.shutters);
          A(!Object.hasOwn(exported,'viewer_ids')&&!Object.hasOwn(exported,'revision'));
          await importer.locator('#ve-close-settings').click();await importer.locator('#save').click();await importer.getByText('השינויים נשמרו ב־Home Assistant.',{exact:true}).waitFor();
          await p.goto(base+'/synthetic-fixture/imported-reader',{waitUntil:'domcontentloaded'});
          const reader=p.locator('genie-floorplan');
          const west=reader.getByRole('button',{name:'West shutter',exact:true}),east=reader.getByRole('button',{name:'East shutter',exact:true});
          await west.waitFor();A.equal(await reader.locator('.gc-slat').count(),2);
          const value=reader.locator('#gc-range-value');
          await east.click();await value.getByText('100%',{exact:true}).waitFor();await reader.locator('#gc-close').click();await value.getByText('0%',{exact:true}).waitFor();await reader.locator('#gc-dismiss').click();
          await west.click();await value.getByText('0%',{exact:true}).waitFor();await reader.locator('#gc-open').click();await value.getByText('100%',{exact:true}).waitFor();
          A.deepEqual(await reader.locator('.gc-slat').evaluateAll(a=>a.map(x=>x.style.getPropertyValue('--gc-closure'))),['0','1']);
          await reader.locator('#gc-stop').click();await value.getByText('100%',{exact:true}).waitFor();
          const slider=reader.getByRole('slider',{name:'Open position'});
          await slider.focus();await slider.press('ArrowDown');await value.getByText('99%',{exact:true}).waitFor();
          await p.screenshot({path:path.join(shots,'compact-native-shutter-en.png'),animations:'disabled'});
          await p.setViewportSize({width:390,height:844});
          A(await reader.locator('#gc-dialog').evaluate(x=>x.scrollWidth<=x.clientWidth));
          await p.screenshot({path:path.join(shots,'compact-native-shutter-phone.png'),animations:'disabled'});

        }
      }catch(error){console.error('Fixture',role,'did not reach expected view',new URL(p.url()).pathname,await p.evaluate(()=>({loaded:document.readyState,ha:!!customElements.get('home-assistant'),genie:!!customElements.get('genie-floorplan'),initial:!!window.hassConnection})));await p.screenshot({path:path.join(shots,`phase3-ha-diagnostic-${role}.png`)});throw error;}
      await ctx.close();
    }
    console.log('Real Chromium + isolated HA: native lock dialog opened for synthetic admin; admin granted one user through the editor, only that member could view, neither member could edit, and the admin built and read back a floor, then imported, exported and saved a separate map with two independent native shutters.');
  }finally{await chrome.close()}
})().catch(e=>{console.error(e);process.exit(1)});
