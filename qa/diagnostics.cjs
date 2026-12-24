const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.env.SOURCE||require('node:path').join(__dirname,'../src/card-dashboard.js'),'utf8');
const code=src.slice(src.indexOf('function genieDiagnostics'),src.indexOf('function mountCompactGenie'));
let storage='',now=10000;
function setup(type,blocked=false){
 const window=new EventTarget(),document=new EventTarget(),controller=new AbortController();
 const context={window,document,Date:class extends Date{static now(){return now}},
 genieDisplayKey:()=> 'genie.display.v1.fixture',performance:{getEntriesByType:()=>[{type}]},localStorage:{
 getItem(){if(blocked)throw Error();return storage||null},
 setItem(k,v){if(blocked)throw Error();storage=v},removeItem(){}}};
 const factory=vm.runInNewContext(code+';genieDiagnostics',context);
 const log=factory((t,k,h)=>t.addEventListener(k,h,{signal:controller.signal}),'test');
 return {log,window,document,controller};
}
const {log,window,document,controller}=setup('navigate');
log.connection(true);log.connection(false);log.connection(false);
assert.equal(log.report().match(/HA disconnected/g).length,1);
document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));now+=8000;log.tick();
assert(!log.report().includes('Timer gap'));
document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));now+=5500;log.tick();
log.slow(399);
window.dispatchEvent(Object.assign(new Event('error'),{error:new TypeError('secret'),filename:'private',lineno:42}));
log.dispose();controller.abort();window.dispatchEvent(new Event('offline'));
assert(!/secret|private|offline/.test(storage));
const next=setup('reload').log;
for(const s of ['Page reload','Page start','Timer gap 6s','TypeError L42','Slow render 399ms','HA disconnected'])assert(next.report().includes(s));
for(let i=0;i<150;i++)next.connection(i%2===0);
assert.equal(JSON.parse(storage).length,100);
assert(setup('navigate',true).log.report().includes('Memory only'));
console.log('Diagnostics OK');