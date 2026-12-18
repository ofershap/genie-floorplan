const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const p=await browser.newPage({offline:true});
 p.on('pageerror',console.error);
 await p.setContent('<style>body{margin:0;background:#141414;color:white;color-scheme:dark}</style><genie-floorplan></genie-floorplan>');
 await p.addScriptTag({path:'dist/genie-floorplan.js'});
 await p.evaluate(()=>{
   const el=document.querySelector('genie-floorplan');
   const assets={art:document.createElement('canvas').toDataURL()};
   const scene={version:1,floors:[{id:'demo',label:'Demo',short:'1',image:'art',rooms:[{id:'hall',name:'Hall',x:50,y:50,maskAsset:'art'}]}]};
   const states={},demo=['בוקר טוב','לילה טוב','פתיחת תריסים','סגירת תריסים'].map((friendly_name,i)=>{
     const entity='script.demo_'+i;
     states[entity]={state:'off',attributes:{friendly_name}};
     return i<2?entity:{entity,icon:'shade'};
   });
   el.setConfig({home:'fictional',language:'he'});
   el.hass={states,connected:true,user:{id:'mock'},connection:{},callWS:async()=>({assets,scene,bindings:{scenes:{demo}}})};
 });
 const bar=p.locator('.gc-bottom');
 await bar.waitFor({timeout:3000});
 for(const width of [800,390,320]){
   await p.setViewportSize({width,height:650});
   assert.deepEqual(await bar.locator('[data-scene]').evaluateAll(bs=>bs.map(b=>b.dataset.icon)),['sun','moon','shadeOpen','shadeClosed']);
   assert(await bar.evaluate(b=>b.scrollWidth<=b.clientWidth));
   if(width===800)assert.equal(await bar.locator('[data-scene="2"]').evaluate(b=>getComputedStyle(b,'::before').borderInlineStartWidth),'1px');
   if(width<500)assert(await bar.locator('.gc-more-actions').isVisible());
   if(process.env.SHOTS)await bar.screenshot({path:process.env.SHOTS+'/bar'+width+'.png'});
 }
 }finally{await browser.close()}
})();
