// Shared interactive presentation. Integrations enter through the host adapter.
const UI={
 he:{title:'מפת הבית',eyebrow:'ג׳יני · תצוגה מקדימה',ha:'ג׳יני · Home Assistant',local:'הדמיה מקומית',connected:'מחובר ל־Home Assistant',disconnected:'אין ישויות זמינות',language:'English',list:'תצוגת קומה',overview:'סקירה',detail:'תאורה ותריסים',map:'מפת קומה',floor:'בחירת קומה',art:'הדמיית קומה',rooms:'כל החדרים בקומה',controls:'בקרי החדר שנבחר',scene:'מצבי תאורה בקומה הנוכחית',onScene:'הדלקת הקומה',evening:'מצב ערב',offScene:'כיבוי הקומה',applied:'מצב התאורה בקומה עודכן',disclaimer:'בית לדוגמה. אין חיבור למכשירים אמיתיים.',reconnect:'החזר חיבור',disconnect:'הדמה ניתוק',reset:'איפוס הדגמה',resetDone:'ההדגמה אופסה',missing:'לא זמין',on:'דולק',off:'כבוי',count:(on,total)=>`תאורה פעילה: ${on} מתוך ${total}`,faults:(n)=>` · ללא נתונים: ${n}`,noData:'אין נתונים זמינים כרגע.',powerOnly:'התקן זה תומך בהדלקה ובכיבוי בלבד.',brightness:'עוצמה',colors:'גוון תאורה',gold:'זהוב',pink:'ורוד',blue:'תכלת',cover:'תריס',coverDetails:'פרטים',coverAction:'פתיחת בקרי תריס',sent:'הפעולה נשלחה ל־Home Assistant',failed:'הפעולה נכשלה ב־Home Assistant', unavailable:'אזור אחד אינו זמין',available:'החיבור בהדגמה חזר',devices:'מכשירים בחדר',quick:'תרחישים בקומה',roomDetails:'פרטי החדר',unbound:'ללא תאורה משויכת'},
 en:{title:'Home floorplan',eyebrow:'Genie · Preview',ha:'Genie · Home Assistant',local:'Offline demo',connected:'Connected to Home Assistant',disconnected:'No entities available',language:'עברית',list:'View mode',overview:'Overview',detail:'Lights and shades',map:'Floor map',floor:'Choose floor',art:'Floor illustration',rooms:'All rooms on this floor',controls:'Selected room controls',scene:'Lighting presets for this floor',onScene:'Floor lights on',evening:'Evening',offScene:'Floor lights off',applied:'Floor lighting preset applied',disclaimer:'Fictional home. No connection to real devices.',reconnect:'Restore connection',disconnect:'Simulate disconnect',reset:'Reset demo',resetDone:'Demo reset',missing:'Unavailable',on:'On',off:'Off',count:(on,total)=>`Lights on: ${on} of ${total}`,faults:(n)=>` · Unavailable: ${n}`,noData:'No data available right now.',powerOnly:'This device supports on and off only.',brightness:'Brightness',colors:'Light color',gold:'Warm',pink:'Pink',blue:'Blue',cover:'Shade',coverDetails:'Details',coverAction:'Open shade controls',sent:'Action sent to Home Assistant',failed:'Home Assistant action failed',unavailable:'One room is unavailable',available:'Demo connection restored',devices:'Room devices',quick:'Scenes on this floor',roomDetails:'Room details',unbound:'No light assigned'}
};
const GENIE_SHADES=[['gold','#ffbf65'],['pink','#f487bb'],['blue','#79bcff']];
function mountDashboard(root,{scene,assets,adapter=null,language='he',noticeByLanguage=null,toolsVisible=true,markerBindings=null}){
  const {floors,coverFloor}=parseScene(scene,assets), $=id=>root.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const state=Object.create(null), media=matchMedia('(max-width:590px)'); let lang=language==='en'?'en':'he',floor=0,selected=0,unavailable=false,cover=68,covers={},shutters={},localShutters=Object.create(null),scenes={},online=false,view='detail',overlayFloor=null;
  const shell=root.querySelector('.shell');
  const icon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 15v-2a5 5 0 1 1 4 0v2z"/><path d="M9 18h6m-5 3h4"/></svg>';
  const defaults=()=>{for(const f of floors)for(const r of f.rooms)state[r.id]={on:!adapter&&r.demoOn,color:0,level:76,available:!adapter,dimmer:!adapter,rgb:!adapter};unavailable=false;cover=68;localShutters=Object.create(null)};defaults();
  const t=()=>UI[lang], label=(item,key)=>item[`${key}En`]&&lang==='en'?item[`${key}En`]:item[key], ann=m=>{$('ann').textContent=m};
  function staticCopy(){const c=t();shell.dir=lang==='he'?'rtl':'ltr';shell.lang=lang;if(root===document){document.documentElement.dir=shell.dir;document.documentElement.lang=lang;document.title=c.title+' · Genie Floorplan'};for(const [id,key] of Object.entries({'eyebrow':adapter?'ha':'eyebrow','title':'title','language':'language','side-title':'controls','drawer-title':'rooms','disclaimer':'disclaimer','reset':'reset','view-overview':'overview','view-detail':'detail','scene-on':'onScene','scene-evening':'evening','scene-off':'offScene'}))$(id).textContent=(id==='disclaimer'&&noticeByLanguage?.[lang])||c[key];for(const [id,key] of Object.entries({stage:'map',tabs:'floor',side:'controls',presets:'scene',views:'list'}))$(id).setAttribute('aria-label',c[key]);$('art').alt=c.art;$('preset-bar').hidden=Boolean(adapter);$('demo-actions').hidden=Boolean(adapter)||!toolsVisible;}
  const orientation=()=>$('tabs').setAttribute('aria-orientation',media.matches?'horizontal':'vertical');media.addEventListener('change',orientation);orientation();
  const skill=()=>floors[floor];
  const shutterWords=()=>lang==='he'?{group:'תריסים',open:'פתח',close:'סגור',position:'מיקום',opening:'נפתח',closing:'נסגר'}:{group:'Shutters',open:'Open',close:'Close',position:'Position',opening:'Opening',closing:'Closing'};
  function renderShutters(f){
    const art=$('shutter-art'), controls=$('shutter-controls'), words=shutterWords();
    if(art.dataset.floor!==f.id){
      art.dataset.floor=f.id;
      art.innerHTML=f.shutters.map(s=>`<div class="shutter-window" data-known="false" style="--sx:${s.x}%;--sy:${s.y}%;--sw:${s.width}%;--sh:${s.height}%"><span></span></div>`).join('');
    }
    controls.setAttribute('aria-label',words.group);
    let count=0;
    controls.innerHTML=f.shutters.map((s,i)=>{
      const shown=!markerBindings||entityDomain(markerBindings.shutters?.[s.id])==='cover';
      const item=!shown?null:adapter?shutters[s.id]:{ready:true,position:localShutters[s.id]??65,features:7}, node=art.children[i];
      const pos=item?.ready?item.position:null, motion=item?.ready&&['opening','closing'].includes(item.state)?item.state:null;
      node.hidden=!item;
      node.dataset.known=String(Boolean(item?.ready&&(pos!==null||motion)));
      node.style.setProperty('--closure',String(1-(pos??(motion==='opening'?100:0))/100));
      if(!item)return ''; // HA strips bindings the viewer cannot read.
      count++;const name=esc(label(s,'name'));
      if(!item.ready)return `<div class="shutter-row"><strong>${name}</strong><small>${t().missing}</small></div>`;
      const action=(a,b)=>`<button class="quiet" id="shutter-${a}-${i}" type="button" data-shutter="${i}" data-shutter-action="${a}" aria-label="${name}: ${b}">${b}</button>`;
      return `<div class="shutter-row"><strong>${name}</strong>${item.features&1?action('open',words.open):''}${item.features&2?action('close',words.close):''}${item.features&4&&pos!==null?`<input id="shutter-range-${i}" type="range" min="0" max="100" value="${pos}" data-shutter-range="${i}" aria-label="${name}: ${words.position}" aria-describedby="shutter-value-${i}">`:''}<output id="shutter-value-${i}">${pos===null?'':pos+'%'}${motion?' '+words[motion]:''}</output></div>`;
    }).join('');
    controls.hidden=!count;
  }
  function setShutter(index,action,value){
    const s=skill().shutters[index];if(!s)return;
    if(adapter)runAction(()=>adapter.shutter(s,action,value));
    else{localShutters[s.id]=action==='open'?100:action==='close'?0:value;render()}
  }
  function render(focus=null){const c=t(),old=focus||root.activeElement?.id,f=skill(),cv=covers[f.id],floorScenes=scenes[f.id]||[];shell.dataset.mode=view;$('view-overview').setAttribute('aria-pressed',String(view==='overview'));$('view-detail').setAttribute('aria-pressed',String(view==='detail'));$('status').textContent=adapter?(online?c.connected:c.disconnected):c.local;$('floor-name').textContent=label(f,'label');if($('art').getAttribute('src')!==f.src)$('art').src=f.src;$('map').setAttribute('aria-labelledby',`tab${floor}`);
    $('tabs').innerHTML=floors.map((x,i)=>`<button id="tab${i}" role="tab" aria-controls="map" aria-selected="${i===floor}" tabindex="${i===floor?0:-1}" data-floor="${i}" aria-label="${esc(label(x,'label'))}" title="${esc(label(x,'label'))}">${i+1}</button>`).join('');
    const unbound=i=>(adapter&&state[f.rooms[i].id].configured===false)||(markerBindings&&!['light','switch'].includes(entityDomain(markerBindings.lights?.[f.rooms[i].id]))), missing=i=>adapter?!state[f.rooms[i].id].available:unavailable&&i===0, say=i=>unbound(i)?c.unbound:missing(i)?c.missing:state[f.rooms[i].id].on?c.on:c.off, roomOnly=i=>missing(i)&&state[f.rooms[i].id].devices?.length;
    const overlay=$('overlay');
    if(overlayFloor!==f.id){overlayFloor=f.id;overlay.replaceChildren(...f.rooms.map(r=>genieMask(r.id,r.mask)));}
    let on=0,miss=0,total=0;
    [...overlay.querySelectorAll('[data-room-mask]')].forEach((n,i)=>{
     const r=f.rooms[i],s=state[r.id],m=missing(i)||unbound(i);if(!unbound(i)){total++;if(m)miss++;else if(s.on)on++;}
     const h=s.explicitColor?GENIE_SHADES[s.color]?.[1]:null,tint=adapter?s.actualRgb:h?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):null;
     geniePaintMask(n,m?'unknown':s.on?'on':'off',tint);
    });genieShadows(overlay);
    $('zonehits').innerHTML=f.rooms.map((r,i)=>unbound(i)&&markerBindings?'':`<button id="zone${i}" type="button" class="zone ${unbound(i)?'unbound':missing(i)?'unknown':state[r.id].on?'on':''} ${i===selected?'active':''}" style="--x:${r.x}%;--y:${r.y}%" aria-pressed="${state[r.id].on&&!missing(i)}" aria-label="${esc(label(r,'name'))}, ${roomOnly(i)?c.roomDetails:say(i)}" ${roomOnly(i)?`data-pick="${i}"`:`data-toggle="${i}"`} ${missing(i)&&!roomOnly(i)?'disabled':''}><span class="dot" aria-hidden="true">${unbound(i)?'·':missing(i)?'!':icon}</span><span class="name" aria-hidden="true">${esc(label(r,'name'))}</span></button>`).join('');
    renderShutters(f);
    $('count').textContent=c.count(on,total)+(miss?c.faults(miss):'');
    $('rooms').innerHTML=f.rooms.map((r,i)=>`<div class="row"><button class="pick" id="pick${i}" data-pick="${i}" ${i===selected?'aria-current="true"':''}>${esc(label(r,'name'))}</button><button class="toggle" id="toggle${i}" data-toggle="${i}" aria-label="${esc(label(r,'name'))}, ${say(i)}" aria-pressed="${state[r.id].on&&!missing(i)}" ${missing(i)?'disabled':''}>${say(i)}</button></div>`).join('');
    const r=f.rooms[selected],s=state[r.id];$('detail').innerHTML=`<h3>${esc(label(r,'name'))} · ${say(selected)}</h3>${unbound(selected)?'':missing(selected)?`<p>${c.noData}</p>`:!s.dimmer?`<p>${c.powerOnly}</p>`:`<label class="level">${c.brightness} <input id="brightness" type="range" min="1" max="100" value="${s.level}"><bdi id="brightnessv">${s.level}%</bdi></label>${s.rgb?`<div role="group" class="swatches" aria-label="${c.colors}">${GENIE_SHADES.map(([n,h],i)=>`<button id="color${i}" class="swatch" style="--s:${h}" aria-label="${c[n]}" aria-pressed="${(adapter||s.explicitColor)&&s.color===i}" data-color="${i}"><span></span></button>`).join('')}</div>`:''}`}${!adapter&&f.id===coverFloor?`<label class="level cover-control">${c.cover} <input id="cover" type="range" min="0" max="100" value="${cover}"><bdi id="coverv">${cover}%</bdi></label>`:''}${cv?`<div class="level cover-control">${c.cover} ${!cv.ready?`<span>${c.missing}</span>`:`${cv.adjustable&&cv.position!==null?`<input id="coverpos" aria-label="${c.cover}" type="range" min="0" max="100" value="${cv.position}"><bdi id="coverv">${cv.position}%</bdi>`:''}<button id="cover" class="quiet" aria-label="${c.coverAction}">${cv.position!==null&&(!cv.adjustable)?`${cv.position}% · `:''}${c.coverDetails}</button>`}</div>`:''}`;
    const auxiliary=$('room-devices');auxiliary.hidden=view==='overview'||!s.devices?.length;auxiliary.innerHTML=`${s.devices?.length?`<div class="aux-devices" role="group" aria-label="${c.devices}"><span class="aux-title">${c.devices}</span>${s.devices.map((d,i)=>['sensor','binary_sensor'].includes(d.domain)?`<span class="device-reading">${esc(d.name)} <bdi>${esc(d.available?d.state:c.missing)}</bdi></span>`:`<button class="quiet" type="button" id="device${i}" data-device="${i}" ${d.available?'':'disabled'}>${esc(d.name)} <bdi>${esc(d.available?d.state:c.missing)}</bdi></button>`).join('')}</div>`:''}`;
    const shortcuts=$('ha-scenes');shortcuts.hidden=!floorScenes.length;shortcuts.setAttribute('aria-label',c.quick);
    shortcuts.innerHTML=floorScenes.map((x,i)=>`<button class="control-chip" id="ha-scene${i}" type="button" data-quick="${i}" ${x.available?'':'disabled'}>${esc(x.name)}${x.available?'':` · ${c.missing}`}</button>`).join('');
    $('unavailable').textContent=unavailable?c.reconnect:c.disconnect;if(old&&$(old)&&!$(old).disabled)$(old).focus({preventScroll:true});else if(old&&$(old)?.disabled)$(`tab${floor}`).focus({preventScroll:true});
  }
  function activate(n,focus=false){floor=n;selected=0;render(focus?`tab${n}`:null);if(focus){const tab=$(`tab${n}`),rail=$('tabs');const r=rail.getBoundingClientRect(),b=tab.getBoundingClientRect();if(media.matches&&b.left<r.left)rail.scrollLeft-=r.left-b.left;if(media.matches&&b.right>r.right)rail.scrollLeft+=b.right-r.right;if(!media.matches&&b.top<r.top)rail.scrollTop-=r.top-b.top;if(!media.matches&&b.bottom>r.bottom)rail.scrollTop+=b.bottom-r.bottom}}
  async function runAction(fn){try{if(!$('fault'))return;$('fault').textContent='';await fn();if($('ann'))ann(t().sent)}catch{if(!$('fault'))return;$('fault').textContent=t().failed;ann(t().failed);adapter.refresh()}}
  const send=(r,action,value)=>runAction(()=>adapter.action(r,action,value));
  const events=new AbortController(),listen=(el,type,cb)=>el.addEventListener(type,cb,{signal:events.signal});
  listen(root,'click',e=>{const b=e.target.closest('button');if(!b||!shell.contains(b))return;const d=b.dataset;
    if(d.floor!==undefined)activate(+d.floor,true);
    else if(d.toggle!==undefined){const i=+d.toggle,r=skill().rooms[i];if(unavailable&&i===0)return;selected=i;view='detail';if(adapter){if(!state[r.id].available)return;render();send(r,'toggle')}else{const s=state[r.id];s.on=!s.on;render();ann(`${label(r,'name')}: ${s.on?t().on:t().off}`)}}
    else if(d.pick!==undefined){selected=+d.pick;view='detail';render()}
    else if(d.color!==undefined){const r=skill().rooms[selected],s=state[r.id];if(adapter){if(s.rgb)send(r,'color',+d.color)}else{s.color=+d.color;s.explicitColor=true;s.on=true;render()}}
    else if(d.view){view=d.view;render()}
    else if(d.preset&&!adapter){skill().rooms.forEach((r,i)=>{if(unavailable&&i===0)return;const s=state[r.id];s.on=d.preset!=='off';if(d.preset==='on')s.level=100;if(d.preset==='evening'){s.level=31;s.color=0;s.explicitColor=false}});render();ann(t().applied)}
    else if(b.id==='language'){lang=lang==='he'?'en':'he';staticCopy();adapter?.language?.(lang);render()}
    else if(d.device!==undefined&&adapter)adapter.device(skill().rooms[selected],+d.device);
    else if(d.quick!==undefined&&adapter)runAction(()=>adapter.quick(skill(),+d.quick));
    else if(d.shutter!==undefined)setShutter(+d.shutter,d.shutterAction);
    else if(b.id==='cover'&&adapter)adapter.cover({floor:skill()});
    else if(b.id==='reset'&&!adapter){defaults();activate(0);ann(t().resetDone)}
    else if(b.id==='unavailable'&&!adapter){unavailable=!unavailable;render();ann(unavailable?t().unavailable:t().available)}
  });
  listen($('tabs'),'keydown',e=>{let n=floor;if(e.key==='ArrowDown'||e.key===(lang==='he'?'ArrowLeft':'ArrowRight'))n=(floor+1)%floors.length;else if(e.key==='ArrowUp'||e.key===(lang==='he'?'ArrowRight':'ArrowLeft'))n=(floor+floors.length-1)%floors.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=floors.length-1;else return;e.preventDefault();activate(n,true)});
  listen(root,'input',e=>{if(e.target.dataset.shutterRange!==undefined)$(`shutter-value-${e.target.dataset.shutterRange}`).textContent=e.target.value+'%';if(e.target.id==='cover'&&!adapter){cover=+e.target.value;$('coverv').textContent=cover+'%'}if(e.target.id==='coverpos'&&adapter)$('coverv').textContent=e.target.value+'%';if(e.target.id==='brightness'){const r=skill().rooms[selected],v=+e.target.value;state[r.id].level=v;$('brightnessv').textContent=v+'%';$('overlay').querySelectorAll('.lit')[selected].style.setProperty('--strength',v/100);if(r.led)$('overlay').querySelector('.led')?.style.setProperty('--strength',v/100)}});
  listen(root,'change',e=>{if(e.target.dataset.shutterRange!==undefined)setShutter(+e.target.dataset.shutterRange,'position',+e.target.value);if(adapter&&e.target.id==='coverpos'){const floor=skill(),position=+e.target.value;runAction(()=>adapter.cover({floor,position}))}if(adapter&&e.target.id==='brightness'){const r=skill().rooms[selected];if(state[r.id].dimmer)send(r,'brightness',+e.target.value)}});
  staticCopy();render();
  return {update(snapshot){let dirty=false;for(const f of floors)for(const r of f.rooms){const next=snapshot.rooms[r.id];if(JSON.stringify(next)!==JSON.stringify(state[r.id])){state[r.id]=next;dirty=true}}if(JSON.stringify(snapshot.covers)!==JSON.stringify(covers)||JSON.stringify(snapshot.shutters)!==JSON.stringify(shutters)||JSON.stringify(snapshot.scenes)!==JSON.stringify(scenes)||snapshot.online!==online){covers=snapshot.covers;shutters=snapshot.shutters||{};scenes=snapshot.scenes;online=snapshot.online;dirty=true}if(dirty||snapshot.force)render()},dispose(){events.abort();media.removeEventListener('change',orientation)}};
}
