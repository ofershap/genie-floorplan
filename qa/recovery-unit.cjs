const fs=require('node:fs'), vm=require('node:vm'), A=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../src/ha-card.js'),'utf8');
let now=1e6,seq=0,timers=new Map(),logs=[],reloads=0,fetches=0;
const storage=new Map();
const win=new EventTarget(),doc=new EventTarget();doc.hidden=false;win.location={reload(){reloads++}};
doc.defaultView=win;
// Minimal node tree: the card builds the reload notice with DOM calls, so the harness needs them.
class Node{
  constructor(tag){this.tag=tag;this.children=[];this.parentNode=null;this.isConnected=true;this.className='';this.dir='';this.type='';this.listeners={};this.style={};this._text=''}
  setAttribute(key,value){(this.attrs??={})[key]=String(value)}
  append(...kids){for(const kid of kids){kid.parentNode=this;kid.isConnected=true;this.children.push(kid)}}
  remove(){const parent=this.parentNode;if(parent){parent.children=parent.children.filter(child=>child!==this);this.parentNode=null;this.isConnected=false}}
  addEventListener(type,fn){(this.listeners[type]??=[]).push(fn)}
  press(){for(const fn of this.listeners.click??[])fn()}
  replaceChildren(...kids){for(const kid of this.children)kid.parentNode=null;this.children=[];this.append(...kids)}
  querySelector(){return null}
  getElementById(){return null}
  get firstChild(){return this.children[0]}
  get lastChild(){return this.children[this.children.length-1]}
  set textContent(value){this._text=String(value);this.children=[]}
  get textContent(){return this._text}
}
doc.createElement=tag=>new Node(tag);
function timeout(fn,ms){const key=++seq;timers.set(key,{at:now+ms,fn});return key}
function clear(key){timers.delete(key)}
async function flush(){for(let i=0;i<12;i++)await Promise.resolve()}
async function advance(ms){const end=now+ms;for(;;){const entry=[...timers].sort((a,b)=>a[1].at-b[1].at).find(([k,v])=>v.at<=end);if(!entry)break;now=entry[1].at;timers.delete(entry[0]);entry[1].fn();await flush()}now=end;await flush()}
class Element{constructor(){this.isConnected=true;this.ownerDocument=doc;this.style={};this.shadowRoot=new Node('shadow')}attachShadow(){return this.shadowRoot}}
const context={HTMLElement:Element,customElements:{get:()=>true},GENIE_PLACE_ICONS:[],Date:class extends Date{static now(){return now}},setTimeout:timeout,clearTimeout:clear,setInterval:()=>1,clearInterval:()=>{},AbortController,window:win,document:doc,navigator:{onLine:true},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},genieDisplayKey:()=> 'genie.display.v1.test',genieDisplayPrefs:()=>({wall:true}),fetch:async()=>{fetches++;throw Error('the card must not probe or reload the page itself')},URL};
const Class=vm.runInNewContext(src+';GenieFloorplan',context);
const card=new Class();card._message=kind=>card.message=kind;card._mount=function(){this._dashboard?.dispose();this._dashboard={dispose(){},offline(){card.online=false},recovery(e){logs.push(e)}}};card._sync=function(){card.online=!card._wasOffline};card._wallMode=()=>true;
const notice=()=>card.shadowRoot.children.find(child=>typeof child.className==='string'&&child.className.startsWith('gc-recovery'));
let mode='fail',ping='ok',calls=0,connection={connected:true,ping:()=>ping==='hang'?new Promise(()=>{}):Promise.resolve()};
let h={connected:true,user:{id:'user'},connection,callWS(){calls++;if(mode==='fail')return Promise.reject(new Error());if(mode==='hang')return new Promise(()=>{});if(mode==='denied')return Promise.reject({code:'unauthorized'});return Promise.resolve({})}};
(async()=>{
 card.setConfig({home:'test'});card.hass=h;await flush();A.equal(calls,1);A(!card._dashboard);A.equal(card._attempted,false);A.equal(notice(),undefined);
 mode='ok';await advance(5000);card._watchdog();await flush();A(card._dashboard);A(card._canAct());A(logs.includes('Recovery succeeded'));
 const original=card._dashboard;h.connected=false;connection.connected=false;card.hass=h;A.equal(card._dashboard,original);A(!card._canAct());A.equal(card.online,false);
 h.connected=true;connection.connected=true;mode='hang';card.hass=h;await advance(12001);A(!card._attempted);A.equal(card._dashboard,original);A(!card._canAct());A(logs.includes('Recovery load timeout'));
 mode='ok';await advance(3000);card._watchdog();await flush();A(card._canAct());A.notEqual(card._dashboard,original);
 ping='hang';mode='hang';card._nextPing=0;card._watchdog();await advance(8001);A(!card._canAct());A(logs.includes('Recovery heartbeat failed'));
 // A failed recovery offers a reload instead of reloading the page by itself.
 await advance(31000);card._watchdog();await flush();A.equal(reloads,0);const bar=notice();A(bar);A(logs.includes('Recovery reload offered'));
 A(bar.firstChild.textContent.includes('Reload the page'));A.equal(bar.lastChild.textContent,'Reload page');A.equal(bar.lastChild.type,'button');A.equal(bar.attrs.role,'status');
 await advance(31000);card._watchdog();await flush();A.equal(reloads,0);A.equal(notice(),bar);
 bar.lastChild.press();A.equal(reloads,1);A(logs.includes('Recovery page reload'));
 mode='ok';ping='ok';await advance(30001);card._watchdog();await flush();A(card._canAct());A(!card._notice);A.equal(notice(),undefined);
 h.connected=false;card.hass=h;h.connected=true;mode='denied';card.hass=h;await flush();A(!card._dashboard);A(!card._canAct());A(card._terminal);const prev=calls;await advance(60000);card._watchdog();await flush();A.equal(calls,prev);A.equal(reloads,1);A.equal(notice(),undefined);
 // Different user loses old session and starts an independent authenticated load.
 mode='ok';h={...h,user:{id:'other'}};card.hass=h;await flush();A(card._canAct());card.disconnectedCallback();A(!card._dashboard);A(!card._canAct());
 A.equal(fetches,0);
 console.log('Recovery unit tests passed: retry, stale map/controls, timeout, heartbeat, reload notice with a press-only reload, authorization and disconnect cleanup');
})().catch(e=>{console.error(e);process.exitCode=1});
