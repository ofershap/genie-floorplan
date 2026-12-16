const {chromium}=require('playwright-core'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const source=process.argv[2],output=process.argv[3];if(!source||!output)throw Error('Specify staged artifact directory and capture directory');
 A.deepEqual(fs.readdirSync(source).sort(),['.nojekyll','index.html']);fs.mkdirSync(output,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});const errors=[],requests=[];
 try{for(const width of [1280,390]){
  const p=await b.newPage({viewport:{width,height:width===390?844:800},offline:true,reducedMotion:'reduce'});p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(path.resolve(source,'index.html')).href);const q=s=>p.locator('genie-floorplan').locator(s);
  await q('#art').evaluate(e=>e.decode());await p.locator('#demo-language').click();await q('#art').evaluate(e=>e.decode());A.equal(await q('#gc-home').innerText(),'Demo home');
  const light=q('[data-tap-light]').first();A.equal(await light.getAttribute('aria-pressed'),'true');await light.click();A.equal(await light.getAttribute('aria-pressed'),'false');
  await q('[data-open=cover]').first().click();A(await q('#gc-cover-range').isVisible());await q('#gc-dismiss').click();
  await q('#gc-more').click();await q('#gc-display-settings').click();await q('#gc-display-wall').check();await q('#gc-dismiss').click();
  A.equal(await q('.gc').getAttribute('data-gc-wall'),'');A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.screenshot({path:path.join(output,`pages-wall-${width}.png`)});
  const floor=q('#gc-floors [data-floor="1"]');if(await floor.isVisible())await floor.click();else {await q('.gc-rail-menu').click();await q('#gc-dialog [data-floor="1"]').click();}
  await q('#art').evaluate(e=>e.decode());A.equal(await q('#art').getAttribute('alt'),'Upper level');
  await p.locator('#demo-language').click();A.equal(await p.locator('html').getAttribute('dir'),'rtl');await p.close();
 }A.deepEqual(requests,[]);A.deepEqual(errors,[]);console.log('Exact two-file Pages artifact verified offline: fixture lighting, cover, floor selection, wall view, and both languages; no external requests.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
