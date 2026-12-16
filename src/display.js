// Display state is client-only. Nothing in this module reads or writes a map package.
const GD_COPY={en:{title:'Display settings',enter:'Full screen',exit:'Exit full screen',expand:'Expand in this window',unexpand:'Exit expanded view',wall:'Wall tablet mode',autohide:'Hide toolbars when idle',idle:'Seconds before hiding',floors:'Show floor switcher',markers:'Marker size',opacity:'Bar background opacity',local:'Settings apply to this browser, user and map.',limited:'Browser and app controls may remain visible.',failed:'Expanded view is unavailable here.'},he:{title:'הגדרות תצוגה',enter:'מסך מלא',exit:'יציאה ממסך מלא',expand:'הרחבה בחלון',unexpand:'יציאה מתצוגה מורחבת',wall:'מצב טאבלט קיר',autohide:'הסתרת סרגלים בחוסר פעילות',idle:'שניות עד להסתרה',floors:'הצגת בורר קומות',markers:'גודל סמנים',opacity:'אטימות רקע הסרגלים',local:'ההגדרות חלות בדפדפן הזה, למשתמש ולמפה הנוכחיים.',limited:'סרגלי הדפדפן או האפליקציה עשויים להישאר גלויים.',failed:'תצוגה מורחבת אינה זמינה כאן.'}};
const GD_DEFAULT={wall:false,hide:null,seconds:10,floors:true,scale:100,opacity:100};
function genieDisplayPrefs(input){
  const o=input&&typeof input==='object'?input:{}, bounded=(k,a,b)=>Number.isInteger(o[k])?Math.max(a,Math.min(b,o[k])):GD_DEFAULT[k];
  return {wall:o.wall===true,hide:typeof o.hide==='boolean'?o.hide:null,seconds:bounded('seconds',3,300),floors:o.floors!==false,scale:bounded('scale',75,130),opacity:bounded('opacity',0,100)};
}
function genieDisplayKey(scope){
  if(!scope)return null;
  // Local partition, not an access check. Seed the digest with the random HA user ID;
  // no raw map name/ID, user ID, device name or data goes into storage.
  let a=2166136261,b=0x9e3779b9;
  for(const ch of JSON.stringify(scope)){const c=ch.codePointAt(0);a=Math.imul(a^c,16777619);b=Math.imul(b^c,0x85ebca6b);b^=b>>>13;}
  return `genie.display.v1.${(a>>>0).toString(16)}${(b>>>0).toString(16).padStart(8,'0')}`;
}
function mountGenieDisplay(root,{shell,dialog,language,scope,on,fit,openSettings,icon,activity}){
  const c=GD_COPY[language]||GD_COPY.en, key=genieDisplayKey(scope), by=id=>root.getElementById(id), doc=shell.ownerDocument, win=doc.defaultView, v=win.visualViewport;
  const full=by('gc-fullscreen'), overlay=by('gc-viewport'), top=shell.querySelector('.gc-top'), bottom=by('gc-bottom'), rail=by('gc-floors');
  let prefs=genieDisplayPrefs(), timer=0, frame=0, nativeDenied=false, pending=false, disposed=false;
  try{if(key)prefs=genieDisplayPrefs(JSON.parse(win.localStorage.getItem(key)));}catch{}
  const native=()=>!nativeDenied&&doc.fullscreenEnabled&&typeof shell.requestFullscreen==='function'&&typeof doc.exitFullscreen==='function';
  const nativeOpen=()=>root.fullscreenElement===shell||doc.fullscreenElement===shell;
  const fallback=()=>typeof overlay.showModal==='function';
  const mode=()=>overlay.open?'viewport':nativeOpen()?'native':'';
  function fullscreenLabel(){return mode()==='viewport'?c.unexpand:mode()==='native'?c.exit:native()?c.enter:c.expand;}
  function updateFull(){const active=Boolean(mode()),label=fullscreenLabel();full.hidden=!(active||native()||fallback());full.title=label;full.setAttribute('aria-label',label);full.setAttribute('aria-pressed',String(active));full.innerHTML=icon(active?'shrink':'expand');const f=by('gc-settings-fullscreen');if(f){f.hidden=full.hidden;f.textContent=label;}}
  function layout(){
    frame=0;if(disposed)return;
    if(prefs.wall&&!mode()){
      const host=root.host.getBoundingClientRect(), y=(v?.offsetTop||0)+(v?.height||win.innerHeight);
      const px=Math.max(0,Math.floor(y-Math.max(host.top,v?.offsetTop||0)));
      shell.style.setProperty('--gc-available-height',`${px}px`);
    }
    fit();
  }
  const schedule=()=>{if(!frame)frame=win.requestAnimationFrame(layout);};
  const ro=typeof win.ResizeObserver==='function'?new win.ResizeObserver(schedule):null;
  // Observing the actual stage width/height catches panel layout and Kiosk header changes.
  // Header visibility can move this card without resizing its own container.
  // Observe enclosing boxes and their preceding siblings generically, without
  // selectors, internal HA references or writes outside this card.
  for(let node=root.host,depth=0;node&&depth<12;depth++){
    ro?.observe(node);if(node.previousElementSibling)ro?.observe(node.previousElementSibling);
    node=node.parentElement||node.getRootNode().host;
  }
  ro?.observe(by('gc-stage'));
  on(win,'resize',schedule);on(doc,'scroll',schedule);on(root.host,'resize',schedule);if(v){on(v,'resize',schedule);on(v,'scroll',schedule);}
  function showBars(){shell.removeAttribute('data-gc-idle');top.inert=false;bottom.inert=false;}
  const barFocus=()=>Boolean(root.activeElement?.matches(':focus-visible')&&(top.contains(root.activeElement)||bottom.contains(root.activeElement)));
  function arm(){
    clearTimeout(timer);
    if(!(prefs.hide??prefs.wall)||dialog.open||activity()||barFocus())return;
    timer=setTimeout(()=>{if(dialog.open||activity()||barFocus()){arm();return;}shell.dataset.gcIdle='';top.inert=true;bottom.inert=true;},prefs.seconds*1000);
  }
  function wake(){showBars();arm();}
  async function closeFullscreen(){
    if(overlay.open){overlay.before(shell);overlay.close();update();full.focus({preventScroll:true});return;}
    if(nativeOpen())try{await doc.exitFullscreen();}catch{}
  }
  function expand(){
    if(!fallback())return false;
    try{overlay.append(shell);overlay.showModal();update();full.focus({preventScroll:true});return true;}
    catch{overlay.before(shell);update();return false;}
  }
  function fullscreenChanged(){update();}
  async function toggle(){
    if(pending)return;
    if(mode()){await closeFullscreen();return;}
    pending=true;
    try{
      if(native()){
        try{await shell.requestFullscreen();if(disposed){if(nativeOpen())await doc.exitFullscreen();return;}if(nativeOpen())return;}catch{}
        nativeDenied=true;
      }
      if(!expand()){by('gc-status').textContent=c.failed;}
    }finally{pending=false;if(!disposed)update();}
  }
  function update(){
    if(disposed)return;
    shell.toggleAttribute('data-gc-wall',prefs.wall);shell.dataset.gcView=mode();
    shell.style.setProperty('--gc-marker-scale',String(prefs.scale*.009));
    shell.style.setProperty('--gc-toolbar-opacity',String(prefs.opacity/100));
    shell.toggleAttribute('data-gc-faded',prefs.opacity!==100);
    rail.hidden=!prefs.floors;updateFull();wake();schedule();
  }
  on(doc,'fullscreenchange',fullscreenChanged);on(shell,'fullscreenchange',fullscreenChanged);
  on(overlay,'cancel',e=>{e.preventDefault();if(!dialog.open)void closeFullscreen();});
  on(full,'click',()=>void toggle());
  on(root,'keydown',e=>{if(e.key==='Escape'&&overlay.open&&!dialog.open){e.preventDefault();void closeFullscreen();return;}wake();});
  on(shell,'pointerdown',e=>{if(!e.target.closest('button,input,select,textarea,label,dialog'))wake();else arm();});
  on(shell,'pointerup',()=>queueMicrotask(arm));on(shell,'pointercancel',()=>queueMicrotask(arm));
  on(shell,'focusin',wake);on(shell,'focusout',()=>queueMicrotask(arm));
  on(dialog,'close',wake);
  on(root,'click',e=>{if(e.target.id==='gc-display-settings')openSettings(e.target);if(e.target.id==='gc-settings-fullscreen'){dialog.close();void toggle();}});
  on(root,'change',e=>{
    const {target:t}=e,k=t.dataset.displayPref;
    if(!k||!Object.hasOwn(GD_DEFAULT,k))return;
    prefs=genieDisplayPrefs({...prefs,[k]:t.type==='checkbox'?t.checked:Number(t.value)});
    try{if(key)win.localStorage.setItem(key,JSON.stringify(prefs));}catch{}
    if(t.type!=='checkbox')t.value=prefs[k];
    const out=by(`gc-display-out-${k}`);if(out)out.value=prefs[k]+'%';
    if(k==='wall')by('gc-display-hide').checked=prefs.hide??prefs.wall;
    update();
  });
  on(root,'input',e=>{const out=by(`gc-display-out-${e.target.dataset.displayPref}`);if(out)out.value=e.target.value+'%';});
  function settings(){
    const check=(k,label,value)=>`<label><input type="checkbox" id="gc-display-${k}" data-display-pref="${k}" ${value?'checked':''}>${label}</label>`;
    const range=(k,label,min,max)=>`<label><span>${label}</span><input type="range" data-display-pref="${k}" min="${min}" max="${max}" value="${prefs[k]}"><output id="gc-display-out-${k}">${prefs[k]}%</output></label>`;
    return `<div class="gc-display-settings">${native()||fallback()?`<button type="button" id="gc-settings-fullscreen">${fullscreenLabel()}</button>`:''}${check('wall',c.wall,prefs.wall)}${check('hide',c.autohide,prefs.hide??prefs.wall)}<label>${c.idle}<input type="number" inputmode="numeric" data-display-pref="seconds" min="3" max="300" value="${prefs.seconds}" required></label>${check('floors',c.floors,prefs.floors)}${range('scale',c.markers,75,130)}${range('opacity',c.opacity,0,100)}<p>${c.local}</p><p>${c.limited}</p></div>`;
  }
  update();
  return {copy:c,settings,wake,closeFullscreen,dispose(){disposed=true;clearTimeout(timer);win.cancelAnimationFrame(frame);ro?.disconnect();if(overlay.open){overlay.before(shell);overlay.close();}if(nativeOpen())void doc.exitFullscreen().catch(()=>{});}};
}
