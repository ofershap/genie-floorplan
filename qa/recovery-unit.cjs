const fs=require('node:fs'), vm=require('node:vm'), A=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../src/ha-card.js'),'utf8');
let now=1e6,seq=0,timers=new Map(),logs=[],reloads=0,requests=0;
const storage=new Map();
const win=new EventTarget(),doc=new EventTarget();doc.hidden=false;win.location={reload(){reloads++}};
function timeout(fn,ms){const key=++seq;timers.set(key,{at:now+ms,fn});return key}
function clear(key){timers.delete(key)}
async function flush(){for(let i=0;i<12;i++)await Promise.resolve()}
async function advance(ms){const end=now+ms;for(;;){const entry=[...timers].sort((a,b)=>a[1].at-b[1].at).find(([k,v])=>v.at<=end);if(!entry)break;now=entry[1].at;timers.delete(entry[0]);entry[1].fn();await flush()}now=end;await flush()}
class Element{constructor(){this.isConnected=true}attachShadow(){this.shadowRoot={replaceChildren(){},querySelector(){return null},getElementById(){return null}}}}
const context={HTMLElement:Element,customElements:{get:()=>true},GENIE_PLACE_ICONS:[],Date:class extends Date{static now(){return now}},setTimeout:timeout,clearTimeout:clear,setInterval:()=>1,clearInterval:()=>{},AbortController,window:win,document:doc,navigator:{onLine:true},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},genieDisplayKey:()=> 'genie.display.v1.test',genieDisplayPrefs:()=>({wall:true}),fetch:async()=>{requests++;return{ok:true,body:null}},URL};
const Class=vm.runInNewContext(src+';GenieFloorplan',context);
const card=new Class();card._message=kind=>card.message=kind;card._mount=function(){this._dashboard?.dispose();this._dashboard={dispose(){},offline(){card.online=false},recovery(e){logs.push(e)}}};card._sync=function(){card.online=!card._wasOffline};card._wallMode=()=>true;
let mode='fail',ping='ok',calls=0,connection={connected:true,ping:()=>ping==='hang'?new Promise(()=>{}):Promise.resolve()};
let h={connected:true,user:{id:'user'},connection,callWS(){calls++;if(mode==='fail')return Promise.reject(new Error());if(mode==='hang')return new Promise(()=>{});if(mode==='denied')return Promise.reject({code:'unauthorized'});return Promise.resolve({})}};
(async()=>{
 card.setConfig({home:'test'});card.hass=h;await flush();A.equal(calls,1);A(!card._dashboard);A.equal(card._attempted,false);
 mode='ok';await advance(5000);card._watchdog();await flush();A(card._dashboard);A(card._canAct());A(logs.includes('Recovery succeeded'));
 const original=card._dashboard;h.connected=false;connection.connected=false;card.hass=h;A.equal(card._dashboard,original);A(!card._canAct());A.equal(card.online,false);
 h.connected=true;connection.connected=true;mode='hang';card.hass=h;await advance(12001);A(!card._attempted);A.equal(card._dashboard,original);A(!card._canAct());A(logs.includes('Recovery load timeout'));
 mode='ok';await advance(3000);card._watchdog();await flush();A(card._canAct());A.notEqual(card._dashboard,original);
 ping='hang';mode='hang';card._nextPing=0;card._watchdog();await advance(8001);A(!card._canAct());A(logs.includes('Recovery heartbeat failed'));
 await advance(31000);card._watchdog();await flush();A.equal(reloads,1);A.equal(requests,1);await advance(31000);card._watchdog();await flush();A.equal(reloads,1);
 mode='ok';ping='ok';await advance(30001);card._watchdog();await flush();A(card._canAct());
 h.connected=false;card.hass=h;h.connected=true;mode='denied';card.hass=h;await flush();A(!card._dashboard);A(!card._canAct());A(card._terminal);const prev=calls;await advance(60000);card._watchdog();await flush();A.equal(calls,prev);A.equal(reloads,1);
 // Different user loses old session and starts an independent authenticated load.
 mode='ok';h={...h,user:{id:'other'}};card.hass=h;await flush();A(card._canAct());card.disconnectedCallback();A(!card._dashboard);A(!card._canAct());
 console.log('Recovery unit tests passed: retry, stale map/controls, timeout, heartbeat, reload cooldown, authorization and disconnect cleanup');
})().catch(e=>{console.error(e);process.exitCode=1});
