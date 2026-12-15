const {chromium}=require('playwright-core'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const source=process.argv[2], output=process.argv[3];if(!source||!output)throw Error('Specify staged artifact directory and capture directory');
 A.deepEqual(fs.readdirSync(source).sort(),['.nojekyll','index.html']);fs.mkdirSync(output,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/google-chrome-stable',args:['--no-sandbox','--disable-background-networking']});const errors=[],requests=[];
 try{for(const width of [1280,390]){const p=await b.newPage({viewport:{width,height:width===390?710:800},offline:true,reducedMotion:'reduce'});p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(path.resolve(source,'index.html')).href);await p.locator('#language').click();A.equal(await p.locator('h1').innerText(),'Home floorplan');
 for(const [index,action] of ['#tab0','#scene-evening','#tab1','#tab2'].entries()){await p.locator(action).click();await p.locator('#art').evaluate(e=>e.decode());A(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(width===1280)await p.screenshot({path:path.join(output,`frame-${index}.png`),animations:'disabled'});if(width===390&&index===1)await p.screenshot({path:path.join(output,'phone.png'),animations:'disabled'});}
 await p.locator('#language').click();A.equal(await p.locator('html').getAttribute('dir'),'rtl');A(await p.getByRole('tab').nth(2).getAttribute('aria-selected')==='true');await p.close();}A.deepEqual(requests,[]);A.deepEqual(errors,[]);
 console.log('Staged Pages artifact: two exact files; desktop/phone floor changes, lighting, bilingual directions, no external requests or errors.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
