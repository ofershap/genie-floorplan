const VE_COPY={
 en:{relocate:'Place by tapping',relocateEffect:'Place effect by tapping',moveHint:'Tap the map to move this point.',add:'Add',save:'Save',search:'Search devices',properties:'Properties',close:'Close',floorSettings:'Floor and background',roomSettings:'Rooms and devices',packageSettings:'Import, export and access',layoutPreview:'Open layout preview',undo:'Undo',redo:'Redo',pan:'Pan',place:'Place on map',source:'Source image',device:'Device',entity:'Entity',icon:'Icon',kind:'Device type',coords:'Control position',effect:'Effect position',endpointA:'Window endpoint A',endpointB:'Window endpoint B',angle:'Window angle',length:'Window length',effectMove:'Move effect',endpoints:'Set window ends',chooseEndA:'Tap the first end of the window.',chooseEndB:'Tap the other end of the window.',placeHint:'Tap the map where the control should go.',duplicate:'This entity already has a control on this floor.',noEntity:'Choose a device first.',settings:'Map settings, room shapes and access',background:'Replace background',fit:'Fit',zoomIn:'Zoom in',zoomOut:'Zoom out',preview:'Simulate state',previewStop:'Stop simulation',off:'Off',on:'On',shadePosition:'Shade opening',simulation:'Preview only. No commands are sent.',selected:'Selected on map',floor:'Floor plan',idle:'Select a control on the image.',position:'Position',placeholder:'Choose an entity',remove:'Remove placement',shortKeys:'Arrow keys move one source pixel. Shift + arrows move ten.',setting:'Map settings',style:{auto:'Automatic',light:'Light',fan:'Fan',switch:'Switch',device:'Other device',shade:'Shade',climate:'Climate',media:'Media',sensor:'Sensor',lock:'Lock',camera:'Camera',vacuum:'Vacuum',scene:'Scene'}},
 he:{relocate:'מקם בלחיצה',relocateEffect:'מקם אפקט בלחיצה',moveHint:'לחץ על המפה במיקום החדש.',add:'הוסף',save:'שמור',search:'חיפוש מכשירים',properties:'מאפיינים',close:'סגור',floorSettings:'קומה ורקע',roomSettings:'חדרים ומכשירים',packageSettings:'ייבוא, ייצוא והרשאות',layoutPreview:'פתח תצוגת מפה',undo:'ביטול',redo:'שחזור',pan:'הזזה',place:'הצב על המפה',source:'תמונת מקור',device:'מכשיר',entity:'ישות',icon:'סמל',kind:'סוג מכשיר',coords:'מיקום הכפתור',effect:'מיקום האפקט',endpointA:'קצה א׳ של החלון',endpointB:'קצה ב׳ של החלון',angle:'זווית החלון',length:'אורך החלון',effectMove:'הזז אפקט',endpoints:'סמן קצות חלון',chooseEndA:'לחץ על הקצה הראשון של החלון.',chooseEndB:'לחץ על הקצה השני של החלון.',placeHint:'לחץ על המפה במקום שבו תרצה את הכפתור.',duplicate:'לישות הזאת כבר יש כפתור בקומה.',noEntity:'בחר קודם מכשיר.',settings:'הגדרות מפה, צורות חדרים והרשאות',background:'החלפת רקע',fit:'התאמה',zoomIn:'הגדל',zoomOut:'הקטן',preview:'הדמיית מצב',previewStop:'סיום הדמיה',off:'כבוי',on:'פעיל',shadePosition:'פתיחת התריס',simulation:'הדמיה בלבד. לא נשלחות פקודות.',selected:'נבחר במפה',floor:'תוכנית קומה',idle:'בחר כפתור בתמונה.',position:'מיקום',placeholder:'בחירת ישות',remove:'הסר מהמפה',shortKeys:'חץ מזיז פיקסל אחד בתמונת המקור. שיפט וחץ מזיזים עשרה.',setting:'הגדרות המפה',style:{auto:'אוטומטי',light:'תאורה',fan:'ונטה',switch:'מתג',device:'מכשיר אחר',shade:'תריס',climate:'מיזוג',media:'מדיה',sensor:'חיישן',lock:'מנעול',camera:'מצלמה',vacuum:'שואב',scene:'תרחיש'}}
};
const VE_INVENTORY={en:{title:'Devices',all:'All',placed:'On map',linked:'Linked, no pin',unmapped:'Not mapped',labels:'Show switch names on the map',empty:'No matching devices',unknown:'Device no longer reported by Home Assistant',show:'Select on the map'},he:{title:'מכשירים',all:'הכול',placed:'על המפה',linked:'משויך, ללא סמן',unmapped:'טרם מופה',labels:'הצג שמות מתגים על המפה',empty:'אין מכשירים מתאימים',unknown:'המכשיר לא מופיע כעת ב־Home Assistant',show:'בחר במפה'}};
const VE_GLYPHS={list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12 4 4L19 6"/>',undo:'<path d="m8 5-5 5 5 5M3 10h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="m16 5 5 5-5 5m5-5H10a5 5 0 0 0 0 10h3"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2.5 6-6 6h-2a5 5 0 0 1-4-2l-4-5a1.5 1.5 0 0 1 2.4-1.8L8 14"/>',settings:'<path d="M4 7h16M4 12h16M4 17h16M8 4v6m8-1v6m-5-1v6"/>',room:'<path d="M4 4h16v16H4zM4 13h6m6 0h4M13 4v5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',fit:'<path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"/>'};
const veGlyph=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VE_GLYPHS[k]}</svg>`;
const vePct=n=>Math.max(0,Math.min(100,Number(Number(n).toFixed(6))));
const veSize=(f,img)=>f?.sourceSize??(img?.naturalWidth?[img.naturalWidth,img.naturalHeight]:null);
const vePoint=(pair,el)=>{el.style.left=pair[0]+'%';el.style.top=pair[1]+'%';};
const veIcon=(style,key)=>style[key]??style.device;
const veArrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
const veSame=(a,b)=>a.every((v,i)=>v===b[i]);
const veBound=(e,id)=>e._hass?.states&&Object.hasOwn(e._hass.states,id)?e._hass.states[id]:undefined;

const visualEditorMethods={
 veReset(){this.veHistory=[];this.veFuture=[];this.veSnapshot=null;this.veGesture=null;this.veSelection=null;this.veMode='';this.veEndpoints=[];this.veZoom=1;this.veOffset=[0,0];this.veChosen='';this.veSwitchNames=false;this.veSimulation=false;this.veSimStates=new Map();this.veSettings=false;this.veSheet=false;this.veDialog='';this.veCursor=[50,50];this.veResize?.disconnect();this.veResize=null;this.veSaved=null;},
 veTool(id,label,glyph,fn,{iconOnly=false,pressed,disabled=false}={}){const b=this.button(id,'',fn,{disabled,className:iconOnly?'ve-icon-only':''});b.innerHTML=veGlyph(glyph);b.append(editDOM('span',{className:'ve-text'},label));b.title=label;b.setAttribute('aria-label',label);if(pressed!==undefined)b.setAttribute('aria-pressed',pressed);return b;},
 veOpen(which){const dlg=this.shadowRoot.getElementById(`ve-dialog-${which}`);if(!dlg||dlg.open)return;this.veDialog=which;if(which==='inventory')this.veFillInventory(dlg);dlg.showModal();if(which==='inventory'&&!matchMedia('(pointer:coarse)').matches)dlg.querySelector('input[type=search]')?.focus({preventScroll:true});},
 veDialogFrame(which,title){const c=VE_COPY[this.lang], dlg=editDOM('dialog',{id:`ve-dialog-${which}`,className:'ve-dialog',dir:this.lang==='he'?'rtl':'ltr'});const header=editDOM('header',{className:'ve-dialog-head'}), label=editDOM('h3',{id:`ve-dialog-${which}-label`},title);dlg.setAttribute('aria-labelledby',label.id);header.append(label,this.veTool(`ve-close-${which}`,c.close,'close',()=>dlg.close(),{iconOnly:true}));dlg.append(header,editDOM('p',{id:`ve-modal-feedback-${which}`,className:'messages ve-modal-feedback',role:'status'}));dlg.addEventListener('close',()=>{if(dlg.isConnected&&this.veDialog===which)this.veDialog='';});return dlg;},
 veRemember(){
  if(!this.draft||this.veGesture)return;
  if(!this.veSnapshot){this.veSnapshot=structuredClone(this.draft);return;}
  if(JSON.stringify(this.veSnapshot)===JSON.stringify(this.draft))return;
  this.veHistory.push(this.veSnapshot);if(this.veHistory.length>25)this.veHistory.shift();
  this.veFuture=[];this.veSnapshot=structuredClone(this.draft);this.veHistoryButtons();
 },
 veHistoryButtons(){const r=this.shadowRoot,u=r.getElementById('ve-undo'),d=r.getElementById('ve-redo');if(u)u.disabled=!this.veHistory.length;if(d)d.disabled=!this.veFuture.length;},
 veReplay(redo){
  const from=redo?this.veFuture:this.veHistory,to=redo?this.veHistory:this.veFuture;if(!from.length||this.saving||this.veGesture)return;
  to.push(structuredClone(this.draft));this.draft=from.pop();this.veSnapshot=structuredClone(this.draft);
  this.floorIx=Math.max(0,Math.min(this.floorIx,this.draft.scene.floors.length-1));this.roomIx=Math.max(0,Math.min(this.roomIx,(this.floor?.rooms?.length??1)-1));
  this.veMode='';this.veEndpoints=[];this.mode='marker';this.points=[];this.dirty=JSON.stringify(this.draft)!==JSON.stringify(this.veSaved);this.draw();this.shadowRoot.getElementById(redo?'ve-redo':'ve-undo')?.focus();
 },
 veList(){const f=this.floor;if(!f)return [];return [...f.rooms.map(item=>({key:`room:${item.id}`,item,group:'room'})),...(f.shutters||[]).map(item=>({key:`shade:${item.id}`,item,group:'shade'})),...(f.placements||[]).map(item=>({key:`device:${item.id}`,item,group:'device'}))];},
 veSelected(){return this.veList().find(x=>x.key===this.veSelection)??null;},
 veBinding(row){return this.draft.bindings[{room:'lights',shade:'shutters',device:'placements'}[row.group]]?.[row.item.id];},
 veInventory(){
  const d=this.draft, states=this._hass?.states??{}, groups=['lights','covers','shutters','devices','scenes','placements'], linked=new Set(), placed=new Set(), rows=[];
  for(const section of groups)for(const val of Object.values(d.bindings[section]??{}))for(const id of Array.isArray(val)?val:[val])if(typeof id==='string')linked.add(id);
  if(d.bindings.cover)linked.add(d.bindings.cover);
  const name=id=>String(states[id]?.attributes?.friendly_name??id);
  for(const [floorIx,f] of d.scene.floors.entries()){
   for(const [section,group,items] of [['lights','room',f.rooms],['shutters','shade',f.shutters??[]],['placements','device',f.placements??[]]])for(const item of items){
    const id=d.bindings[section]?.[item.id];if(!id)continue;placed.add(id);rows.push({id,name:name(id),alias:item.name,floor:f.label,floorIx,key:`${group}:${item.id}`,status:'placed'});
   }
  }
  for(const id of new Set([...Object.keys(states).filter(id=>GENIE_PLACE_DOMAINS.includes(entityDomain(id))||entityDomain(id)==='cover'),...linked]))if(!placed.has(id))rows.push({id,name:name(id),status:linked.has(id)?'linked':'unmapped'});
  return rows.sort((a,b)=>a.name.localeCompare(b.name,this.lang)||a.id.localeCompare(b.id)||(a.floorIx??-1)-(b.floorIx??-1));
 },
 veListSelect(entry){
  const root=this.shadowRoot;this.veDialog='';const dlg=root.getElementById('ve-dialog-inventory');if(dlg?.open)dlg.close();
  this.mode='marker';this.points=[];this.veEndpoints=[];this.veCursorVisible=false;
  if(entry.status==='placed'){
   if(this.floorIx!==entry.floorIx){this.floorIx=entry.floorIx;this.roomIx=0;this.veZoom=1;this.veOffset=[0,0];}
   this.veMode='';this.veSelection=entry.key;this.veSheet=false;
   const row=this.veSelected();if(row?.group==='room'){this.roomIx=this.floor.rooms.indexOf(row.item);this.cursor=this.veControl(row);}
   // Make a previously panned-off or exactly overlapping marker visible before moving focus.
   this.veZoom=1;this.veOffset=[0,0];this.draw();
   [...root.querySelectorAll('.ve-control')].find(n=>n.dataset.row===entry.key)?.focus({preventScroll:true});
  }else{
   this.veChosen=entry.id;this.veMode='place';this.veSheet=false;this.veCursor=[50,50];this.draw();this.notice(VE_COPY[this.lang].placeHint);root.querySelector('.ve-view')?.focus({preventScroll:true});
  }
 },
 veFillInventory(dlg){
  const c=VE_COPY[this.lang], v=VE_INVENTORY[this.lang], r=this.veInventory();
  dlg.querySelector('.ve-inventory-content')?.remove();
  const panel=editDOM('div',{className:'ve-inventory-content'}), search=editDOM('input',{id:'ve-inventory-search',type:'search',placeholder:c.search});search.setAttribute('aria-label',c.search);
  const tabs=editDOM('div',{className:'ve-inventory-filters',role:'group','aria-label':v.title}), results=editDOM('ul',{className:'ve-inventory-rows',id:'ve-inventory-results'});let active='all';
  const labelCheck=editDOM('input',{type:'checkbox',id:'ve-show-switch-names'});labelCheck.checked=this.veSwitchNames;labelCheck.addEventListener('change',()=>{this.veSwitchNames=labelCheck.checked;this.vePaint();});
  const labelWrap=editDOM('label',{className:'ve-inventory-label'},v.labels);labelWrap.prepend(labelCheck);
  const render=()=>{
   const q=search.value.trim().toLocaleLowerCase(this.lang);const matches=r.filter(e=>(active==='all'||e.status===active)&&(!q||[e.name,e.id,e.floor,e.alias].some(x=>x?.toLocaleLowerCase(this.lang).includes(q))));
   results.replaceChildren(...matches.map(e=>{
    const li=editDOM('li'), available=this.floor&&this.draft.assets[this.floor.image], b=this.button('', '',()=>this.veListSelect(e),{className:'ve-inventory-row',disabled:e.status!=='placed'&&!available});
    b.dataset.entity=e.id;b.dataset.status=e.status;if(e.key)b.dataset.target=e.key;
    if(e.key===this.veSelection&&e.floorIx===this.floorIx)b.setAttribute('aria-current','true');
    b.title=e.status==='placed'?v.show:c.place;
    const glyph=editDOM('span',{className:'ve-inventory-icon','aria-hidden':'true'});glyph.innerHTML=genieCardIcon(genieDefaultIcon(entityDomain(e.id)));
    const txt=editDOM('span',{className:'ve-inventory-name'});txt.append(editDOM('bdi',{},e.alias&&e.alias!==e.name?(e.name===e.id?e.alias:e.alias+' · '+e.name):e.name),editDOM('bdi',{className:'ve-inventory-id',dir:'ltr'},e.id));
    const status=editDOM('span',{className:`ve-inventory-status ${e.status}`},v[e.status]);if(e.floor)status.append(editDOM('span',{className:'ve-inventory-floor'},e.floor));
    b.append(glyph,txt,status);li.append(b);return li;
   }));if(!matches.length)results.append(editDOM('li',{className:'ve-inventory-empty'},v.empty));
  };
  for(const state of ['all','placed','linked','unmapped']){const count=state==='all'?r.length:r.filter(e=>e.status===state).length;const b=this.button('',`${v[state]} (${count})`,()=>{active=state;for(const el of tabs.children)el.setAttribute('aria-pressed',String(el.dataset.filter===active));render();});b.dataset.filter=state;b.setAttribute('aria-pressed',String(state===active));tabs.append(b);}
  search.addEventListener('input',render);panel.append(search,tabs,labelWrap,results);dlg.append(panel);render();
 },
 vePaintSwitchNames(o,rows){
  const layer=o.parentElement.querySelector('.ve-switch-names');if(!layer)return;layer.replaceChildren();
  const width=o.clientWidth,height=o.clientHeight;if(!this.veSwitchNames||!width||!height)return;
  const xy=row=>this.veControl(row).map((p,i)=>p*(i?height:width)/100), occupied=rows.map(r=>{const [x,y]=xy(r);return [x-22,y-22,44,44];});
  const intersects=(a,b)=>a[0]<b[0]+b[2]+3&&a[0]+a[2]+3>b[0]&&a[1]<b[1]+b[3]+2&&a[1]+a[3]+2>b[1];
  const switches=rows.filter(r=>entityDomain(this.veBinding(r))==='switch'||r.item.kind==='switch').sort((a,b)=>Number(b.key===this.veSelection)-Number(a.key===this.veSelection));
  const leaders=editSVG('svg',{class:'ve-switch-leaders',viewBox:`0 0 ${width} ${height}`,preserveAspectRatio:'none'});layer.append(leaders);
  for(const r of switches){const [x,y]=xy(r),label=editDOM('bdi',{className:'ve-switch-name'},this.veName(r));label.dataset.row=r.key;layer.append(label);
   const w=label.offsetWidth,h=label.offsetHeight;
   const options=[26,44,66,92].flatMap(n=>[[x-w/2,y+n],[x-w/2,y-h-n],[x+n,y-h/2],[x-w-n,y-h/2],[x+n,y+n*.65],[x-w-n,y+n*.65],[x+n,y-h-n*.65],[x-w-n,y-h-n*.65]]);
   const rect=options.map(([a,b])=>[Math.max(1,Math.min(width-w-1,a)),Math.max(1,Math.min(height-h-1,b)),w,h]).find(box=>!occupied.some(other=>intersects(box,other)));
   if(!rect){label.remove();continue;}occupied.push(rect);label.style.left=rect[0]+'px';label.style.top=rect[1]+'px';const [l,t]=rect,toX=Math.max(l,Math.min(l+w,x)),toY=Math.max(t,Math.min(t+h,y)),dx=toX-x,dy=toY-y,distance=Math.hypot(dx,dy);if(distance>28)leaders.append(editSVG('line',{x1:x+dx*18/distance,y1:y+dy*18/distance,x2:toX,y2:toY,stroke:'#fff','stroke-width':1,'stroke-opacity':'.8'}));
  }
 },
 veControl(row){return row.group==='shade'?genieShutterControl(row.item):[row.item.x,row.item.y];},
 veEffect(row){const i=row.item;return row.group==='room'?[i.fx??i.x,i.fy??i.y]:row.group==='device'?i.effect:null;},
 veImageSize(){return veSize(this.floor,this.shadowRoot.querySelector('.ve-plane img'));},
 veName(row){return row.item.name;},
 veKind(row){const id=this.veBinding(row);return row.group==='shade'?'shade':row.group==='room'?(row.item.kind??'light'):genieKind(row.item.kind,entityDomain(id));},
 veIcon(row){return row.item.icon??(row.group==='room'?(row.item.kind==='fan'?'fan':'light'):row.group==='shade'?'shade':genieDefaultIcon(entityDomain(this.veBinding(row))));},
 veOptionList(select,items,value,labels){for(const v of items)select.append(editDOM('option',{value:v,selected:v===value},labels(v)));return select;},
 veEntities(kinds,current='',showIds=true){
  const states=this._hass?.states||{}, c=VE_COPY[this.lang];
  const ids=Object.keys(states).filter(id=>kinds.includes(entityDomain(id))).sort((a,b)=>String(states[a]?.attributes?.friendly_name??a).localeCompare(String(states[b]?.attributes?.friendly_name??b),this.lang)||a.localeCompare(b));
  if(current&&!ids.includes(current)&&kinds.includes(entityDomain(current)))ids.push(current);
  const s=editDOM('select');s.dir='auto';return this.veOptionList(s,['',...ids],current,id=>id?(showIds&&states[id]?.attributes?.friendly_name?`${states[id].attributes.friendly_name} · ${id}`:states[id]?.attributes?.friendly_name??id):c.placeholder);
 },
 veSet(row,what,p){
  const i=row.item;
  if(what==='control'){
   if(row.group==='shade')i.control=p;
   else{if(row.group==='room'){i.fx??=i.x;i.fy??=i.y;}[i.x,i.y]=p;}
  }else if(what==='effect'){
   if(row.group==='room'){
    const old=this.veEffect(row), dx=p[0]-old[0],dy=p[1]-old[1];
    // Moving the center does not alter the saved room outline or light mask.
    if(i.fx2!==undefined)i.fx2=vePct(i.fx2+dx);if(i.fy2!==undefined)i.fy2=vePct(i.fy2+dy);
    i.fx=p[0];i.fy=p[1];
   } else i.effect=p;
  }else{
   const j=what==='a'?0:1;const ends=genieShutterEnds(i).map(v=>[...v]);if(veSame(ends[1-j],p))return;
   ends[j]=p;i.endpoints=ends;
  }
 },
 veChoose(row,show=true){if(!row)return;if(this.veSelection!==row.key){this.veSelection=row.key;this.veSheet=false;this.veMode='';this.veEndpoints=[];if(row.group==='room'){this.roomIx=this.floor.rooms.indexOf(row.item);this.cursor=this.veControl(row);}this.vePaint();if(show)this.veInspector();}},
 veClient(ev,plane){const r=plane.getBoundingClientRect();return [vePct((ev.clientX-r.left)*100/r.width),vePct((ev.clientY-r.top)*100/r.height)];},
 vePlace(id,p){
  const c=VE_COPY[this.lang], f=this.floor,d=entityDomain(id);if(!d||!f||!this.draft.assets[f.image])return;
  const existing=this.veList().find(x=>this.veBinding(x)===id);if(existing){this.veChoose(existing);this.veMode='';this.draw();this.notice(c.duplicate);return;}
  const name=String(veBound(this,id)?.attributes?.friendly_name??id).slice(0,150)||id;
  if(d==='cover'){
   if((f.shutters||[]).length>=24){this.notice(this.t.invalid);return;}
   const key=this.nextId('shutter'),x=Math.max(0,Math.min(90,p[0]-5)),y=Math.max(0,Math.min(96,p[1]-4));
   (f.shutters??=[]).push({id:key,name,x,y,width:10,height:4,control:p});this.draft.bindings.shutters[key]=id;
   this.veSelection='shade:'+key;this.veMode='ends';this.veEndpoints=[];this.veCursor=[...p];this.veCursorVisible=false;
  }else if(GENIE_PLACE_DOMAINS.includes(d)){
   if((f.placements||[]).length>=128){this.notice(this.t.invalid);return;}
   const key=this.nextId('device'), shift=n=>vePct(n>84?n-8:n+8);
   (f.placements??=[]).push({id:key,name,x:p[0],y:p[1],effect:[p[0],shift(p[1])],kind:'auto',icon:genieDefaultIcon(d)});this.draft.bindings.placements[key]=id;this.veSelection='device:'+key;this.veMode='';
  }else return;
  this.change();this.draw();if(this.veMode==='ends'){this.notice(c.chooseEndA);this.shadowRoot.querySelector('.ve-view')?.focus();}
 },
 veRelocate(row,p){this.veSet(row,this.veMoveWhat||'control',p);this.veMode='';this.veCursorVisible=false;this.change();this.draw();},
 veMarkEnds(row,p){
  if(this.veEndpoints.length===0){this.veEndpoints=[p];this.vePaint();this.notice(VE_COPY[this.lang].chooseEndB);return;}
  if(veSame(p,this.veEndpoints[0]))return;
  row.item.endpoints=[this.veEndpoints[0],p];this.veMode='';this.veEndpoints=[];this.change();this.draw();this.notice('');
 },
 veFit(view,plane,img){
  if(!img.naturalWidth)return;
  const w=view.clientWidth, ratio=img.naturalWidth/img.naturalHeight,pad=w<500?12:18;if(!w)return;
  view.style.setProperty('--ve-fit-height',`${(w-pad)/ratio+pad+49}px`);const reserve=getComputedStyle(view).getPropertyValue('--ve-toolbar-clear').trim()==='49px'?49:0;
  const h=view.clientHeight-reserve;if(!h)return;view.closest('.ve-main')?.style.setProperty('--ve-render-height',`${view.clientHeight}px`);
  const base=Math.min(w-pad,(h-pad)*ratio);const width=base*this.veZoom,height=width/ratio;
  const limit=(x,v)=>Math.max(-v,Math.min(v,x));
  this.veOffset=[limit(this.veOffset[0],Math.max(0,(width-w)/2)+w/4),limit(this.veOffset[1],Math.max(0,(height-h)/2)+h/4)];
  plane.style.width=`${width}px`;plane.style.height=`${height}px`;plane.style.left=`calc(50% + ${this.veOffset[0]}px)`;plane.style.top=`calc(50% + ${this.veOffset[1]-reserve/2}px)`;
  const out=this.shadowRoot.getElementById('ve-scale');if(out)out.textContent=Math.round(100*this.veZoom)+'%';
 },
 vePreviewState(row){
  const s=veBound(this,this.veBinding(row)), initial=row.group==='shade'?(Number.isFinite(s?.attributes?.current_position)?percent(s.attributes.current_position):s?.state==='open'?100:0):(s?.state==='on'?1:0);
  return this.veSimStates.get(row.key)??initial;
 },
 vePaint(){
  const root=this.shadowRoot,o=root.querySelector('.ve-overlay');if(!o)return;
  const selected=this.veSelected(), existing=new Map([...o.querySelectorAll('.ve-grab')].map(n=>[n.dataset.handle,n]));
  const shapes=root.querySelector('.ve-links'), paint=root.querySelector('.ve-paint'), c=VE_COPY[this.lang], rect=o.getBoundingClientRect();shapes.replaceChildren();for(const el of [...paint.children])if(!el.dataset.roomMask)el.remove();
  const connect=(a,b,style)=>{shapes.append(editSVG('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:style.color,'stroke-width':style.width??2,'stroke-dasharray':style.dash??'none','stroke-linecap':'round','vector-effect':'non-scaling-stroke'}));};
  const node=(row,kind,p,icon,cls,label)=>{
   const key=row.key+':'+kind;let n=existing.get(key);existing.delete(key);
   if(!n){n=editDOM('button',{type:'button'});n.dataset.handle=key;n.dataset.row=row.key;n.dataset.what=kind;o.append(n);}
   if(n.dataset.icon!==icon){n.innerHTML=icon?genieCardIcon(icon):'';n.dataset.icon=icon;}
   n.className='ve-grab '+cls+(row.key===this.veSelection?' is-selected':'');n.setAttribute('aria-label',label);n.title=label;vePoint(p,n);return n;
  };
  const rows=this.veList(), maskNodes=new Map([...paint.querySelectorAll('[data-room-mask]')].map(n=>[n.dataset.roomMask,n]));
  for(const row of rows){
   const ctrl=this.veControl(row), sel=row.key===this.veSelection, val=this.vePreviewState(row), kind=this.veKind(row);
   if(row.group==='shade'){
    const ends=genieShutterEnds(row.item), [a,b]=ends;
    connect(a,b,{color:'#17212c',width:sel?7:4});connect(a,b,{color:sel?'var(--ve-accent)':'#fff',width:sel?4:2});
    if(this.veSimulation){const closed=1-val/100;connect(a,a.map((x,i)=>x+(b[i]-x)*closed),{color:'#354242',width:sel?3:2});}
    if(sel&&this.veMode!=='ends'){
     connect(ctrl,a.map((x,i)=>(x+b[i])/2),{color:'#fff',dash:'3 4'});
     node(row,'a',a,'','ve-handle',c.endpointA);node(row,'b',b,'','ve-handle',c.endpointB);
    }
   }else{
    const ef=this.veEffect(row);
    if(sel&&['light','fan'].includes(kind)){connect(ctrl,ef,{color:'#fff',dash:'3 4'});const near=Math.hypot((ef[0]-ctrl[0])*rect.width/100,(ef[1]-ctrl[1])*rect.height/100)<36;const handle=node(row,'effect',ef,'','ve-effect'+(near?' same-spot':''),c.effect);handle.style.setProperty('--ve-ex',ef[0]>82?'-23px':'23px');handle.style.setProperty('--ve-ey',ef[1]>82?'-23px':'23px');}
    const mask=row.group==='room'&&this.draft.assets[row.item.maskAsset];
    if(this.veSimulation&&kind==='light'&&mask&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(mask)){
     let n=maskNodes.get(row.item.id);maskNodes.delete(row.item.id);
     if(!n){n=genieMask(row.item.id,mask);paint.prepend(n);}else n.style.setProperty('--gc-mask',`url(${mask})`);
     const entity=this.veBinding(row),liveState=veBound(this,entity), a=liveState?.attributes, simulated=this.veSimStates.has(row.key), known=simulated||['on','off'].includes(liveState?.state);
     const tint=entityDomain(entity)==='light'&&a?.supported_color_modes?.some?.(m=>HA_RGB.includes(m))?a.rgb_color:null;
     geniePaintMask(n,known?(val?'on':'off'):'unknown',tint);
    }
    if(this.veSimulation&&val&&kind==='fan'){
     const p=editDOM('span',{className:'gc-fan-effect'});vePoint(ef,p);p.innerHTML=genieCardIcon('fan');paint.append(p);
    }
   }
   const control=node(row,'control',ctrl,this.veIcon(row),'ve-control',this.veName(row));
   if(this.veSimulation&&kind==='light'){
    const bound=this.veBinding(row), reported=veBound(this,bound)?.state;
    control.dataset.simLight=this.veSimStates.has(row.key)||['on','off'].includes(reported)?(val?'on':'off'):'unknown';
   }else delete control.dataset.simLight;
  }
  if(this.veEndpoints.length){const [x,y]=this.veEndpoints[0];shapes.append(editSVG('circle',{cx:x,cy:y,r:.8,fill:'var(--ve-accent)',stroke:'#fff','vector-effect':'non-scaling-stroke'}));}
  if(['place','ends','relocate'].includes(this.veMode)&&this.veCursorVisible){const [x,y]=this.veCursor;shapes.append(editSVG('circle',{cx:x,cy:y,r:1.1,fill:'none',stroke:'#fff','stroke-width':2,'vector-effect':'non-scaling-stroke'}));}
  for(const n of maskNodes.values())n.remove();
  for(const n of existing.values())n.remove();this.vePaintSwitchNames(o,rows);
 },
 veInspector(){
  const panel=this.shadowRoot.querySelector('.ve-inspector');if(!panel)return;
  const row=this.veSelected(), c=VE_COPY[this.lang], size=this.veImageSize();
  panel.replaceChildren();panel.toggleAttribute('data-picked',!!row);panel.parentElement.classList.toggle('has-selection',!!row);
  panel.classList.toggle('is-open',this.veSheet);
  if(!row)return;
  const head=editDOM('div',{className:'ve-details-head'}), topic=editDOM('div');topic.append(editDOM('p',{className:'ve-topic'},c.selected),editDOM('h3',{},this.veName(row)));const sheet=this.veTool('ve-sheet',c.properties,this.veSheet?'down':'up',()=>{this.veSheet=!this.veSheet;this.veInspector();this.shadowRoot.getElementById('ve-sheet')?.focus();});sheet.classList.add('ve-sheet-button');sheet.setAttribute('aria-expanded',this.veSheet);sheet.setAttribute('aria-controls','ve-properties');head.append(topic,sheet);panel.append(head);
  const body=editDOM('div',{className:'ve-body',id:'ve-properties'}),stack=editDOM('div',{className:'ve-fields'});body.append(stack);panel.append(body);
  if(row.group==='room')stack.append(this.text(this.t.roomName,row.item.name,v=>{row.item.name=v;delete row.item.nameEn;this.vePaint();}));
  const group={room:'lights',shade:'shutters',device:'placements'}[row.group], kinds={room:['light','switch'],shade:['cover'],device:GENIE_PLACE_DOMAINS}[row.group];
  const ent=this.veEntities(kinds,this.veBinding(row));ent.id='ve-bound';ent.addEventListener('change',()=>{if(ent.value)this.draft.bindings[group][row.item.id]=ent.value;else delete this.draft.bindings[group][row.item.id];this.change();this.vePaint();});stack.append(this.field(c.entity,ent));
  const icon=this.veOptionList(editDOM('select',{id:'ve-icon'}),GENIE_PLACE_ICONS,this.veIcon(row),k=>veIcon(c.style,k));icon.addEventListener('change',()=>{row.item.icon=icon.value;this.change();this.vePaint();});stack.append(this.field(c.icon,icon));
  if(row.group!=='shade'){
   const opts=row.group==='room'?['light','fan']:GENIE_PLACE_KINDS;
   const kind=this.veOptionList(editDOM('select',{id:'ve-kind'}),opts,row.item.kind??(row.group==='room'?'light':'auto'),k=>veIcon(c.style,k));kind.addEventListener('change',()=>{row.item.kind=kind.value;if(!row.item.icon||['light','fan','switch','device'].includes(row.item.icon))row.item.icon=kind.value==='auto'?genieDefaultIcon(entityDomain(this.veBinding(row))):kind.value;this.change();this.vePaint();this.veInspector();});stack.append(this.field(c.kind,kind));
  }
  const pair=(title,k,p)=>{
   const box=editDOM('section');box.append(editDOM('p',{className:'ve-meta'},title));const inputs=editDOM('div',{className:'ve-coords'});box.append(inputs);stack.append(box);
   for(const [i,axis] of ['X','Y'].entries()){
    const range=size?.[i], value=range?p[i]*range/100:p[i];const text=range?`${axis} · px`:`${axis} · %`;
    const el=editDOM('input',{id:`ve-${k}-${axis.toLowerCase()}`,type:'number',min:'0',max:String(range||100),step:range?'1':'0.1',value:String(Number(value.toFixed(range?0:1)))});
    el.addEventListener('change',()=>{const n=el.valueAsNumber;if(!Number.isFinite(n)){el.value=String(Number(value.toFixed(range?0:1)));return;}const get=k==='control'?this.veControl(row):k==='effect'?this.veEffect(row):genieShutterEnds(row.item)[k==='a'?0:1];const q=[...get];q[i]=vePct(n*100/(range||100));this.veSet(row,k,q);this.change();this.vePaint();this.veInspector();this.shadowRoot.getElementById(el.id)?.focus();});inputs.append(this.field(text,el));
   }
  };
  const move=(id,label,what,p)=>this.button(id,label,()=>{this.veMode='relocate';this.veMoveWhat=what;this.veCursor=[...p];this.veCursorVisible=false;this.veSheet=false;this.draw();this.notice(c.moveHint);this.shadowRoot.querySelector('.ve-view')?.focus();});
  pair(c.coords,'control',this.veControl(row));stack.append(move('ve-relocate',c.relocate,'control',this.veControl(row)));
  if(row.group==='shade'){
   const [a,b]=genieShutterEnds(row.item);pair(c.endpointA,'a',a);pair(c.endpointB,'b',b);
   const dx=(b[0]-a[0])*(size?.[0]??100)/100,dy=(b[1]-a[1])*(size?.[1]??100)/100;
   stack.append(editDOM('p',{className:'ve-meta',id:'ve-angle'},`${c.angle}: ${Math.round(Math.atan2(dy,dx)*180/Math.PI)}° · ${c.length}: ${Math.round(Math.hypot(dx,dy))} ${size?'px':'%'}`));
   const mark=this.button('ve-mark-ends',c.endpoints,()=>{this.veMode=this.veMode==='ends'?'':'ends';this.veEndpoints=[];this.veSheet=false;this.draw();if(this.veMode){this.notice(c.chooseEndA);this.shadowRoot.querySelector('.ve-view')?.focus();}});mark.setAttribute('aria-pressed',this.veMode==='ends');stack.append(mark);
  } else if(['light','fan'].includes(this.veKind(row))){pair(c.effect,'effect',this.veEffect(row));stack.append(move('ve-relocate-effect',c.relocateEffect,'effect',this.veEffect(row)));}
  if(this.veSimulation){
   if(row.group==='shade'){
    const slider=editDOM('input',{type:'range',min:'0',max:'100',value:String(this.vePreviewState(row)),id:'ve-sim-shade'}), out=editDOM('output',{},slider.value+'%');slider.addEventListener('input',()=>{this.veSimStates.set(row.key,+slider.value);out.textContent=slider.value+'%';this.vePaint();});stack.append(this.field(c.shadePosition,slider),out);
   }else{const sim=this.button('ve-sim-switch',this.vePreviewState(row)?c.on:c.off,()=>{this.veSimStates.set(row.key,this.vePreviewState(row)?0:1);this.vePaint();this.veInspector();this.shadowRoot.getElementById('ve-sim-switch')?.focus()});sim.setAttribute('aria-pressed',Boolean(this.vePreviewState(row)));stack.append(sim);}
  }
  stack.append(editDOM('p',{className:'ve-meta'},c.shortKeys));
  if(row.group==='device')stack.append(this.button('ve-remove',c.remove,()=>{this.floor.placements=this.floor.placements.filter(p=>p!==row.item);delete this.draft.bindings.placements[row.item.id];this.veSelection=null;this.change();this.draw();}));
 },
 veCanvas(view,plane,img){
  const c=VE_COPY[this.lang], root=this.shadowRoot;
  const overlay=editDOM('div',{className:'ve-overlay'}), paint=editDOM('div',{className:'ve-paint'});paint.setAttribute('aria-hidden','true');
  const links=editSVG('svg',{class:'ve-links',viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'});overlay.append(links);const names=editDOM('div',{className:'ve-switch-names','aria-hidden':'true'});plane.append(paint,overlay,names);
  const fit=()=>{this.veFit(view,plane,img);this.vePaint();};
  let pendingFit=false;this.veResize?.disconnect();this.veResize=new ResizeObserver(()=>{if(pendingFit)return;pendingFit=true;requestAnimationFrame(()=>{pendingFit=false;if(view.isConnected)fit();});});this.veResize.observe(view);
  img.addEventListener('load',()=>{fit();this.veInspector();});if(img.complete)queueMicrotask(()=>{if(plane.isConnected){fit();this.veInspector();}});
  const zoom=(v,reset=false)=>{this.veZoom=Math.min(4,Math.max(1,Math.round(v*100)/100));if(reset)this.veOffset=[0,0];fit();};
  const zoomers=editDOM('div',{className:'ve-zoom'});const down=this.button('ve-zoom-out','−',()=>zoom(this.veZoom/1.25)), up=this.button('ve-zoom-in','+',()=>zoom(this.veZoom*1.25)), out=editDOM('output',{id:'ve-scale'},Math.round(this.veZoom*100)+'%');down.setAttribute('aria-label',c.zoomOut);up.setAttribute('aria-label',c.zoomIn);zoomers.append(down,out,up,this.veTool('ve-fit',c.fit,'fit',()=>zoom(1,true),{iconOnly:true}));view.append(zoomers);
  view.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(this.veZoom*(e.deltaY<0?1.12:1/1.12));},{passive:false});
  const keydown=e=>{
   if(e.target.matches('input,select,textarea'))return;
   const target=e.target.closest('.ve-grab');const delta=veArrow[e.key];
   if(target&&delta){
    const row=this.veList().find(r=>r.key===target.dataset.row), k=target.dataset.what;if(!row)return;
    e.preventDefault();this.veChoose(row);const size=this.veImageSize()??[100,100];const a=k==='control'?this.veControl(row):k==='effect'?this.veEffect(row):genieShutterEnds(row.item)[k==='a'?0:1];
    const p=a.map((x,i)=>vePct(x+delta[i]*(e.shiftKey?10:1)*100/size[i]));this.veSet(row,k,p);this.change();this.vePaint();this.veInspector();
   }else if(e.key==='Escape'&&this.veMode){e.preventDefault();this.veMode='';this.veEndpoints=[];this.draw();}
   else if(delta&&this.veMode==='pan'){e.preventDefault();this.veOffset=this.veOffset.map((x,i)=>x-delta[i]*24);fit();}
   else if(delta&&['place','ends','relocate'].includes(this.veMode)){e.preventDefault();const size=this.veImageSize()??[100,100];this.veCursor=this.veCursor.map((x,i)=>vePct(x+delta[i]*100*(e.shiftKey?25:5)/size[i]));this.veCursorVisible=true;this.vePaint();}
  };
  view.addEventListener('keydown',keydown);
  overlay.addEventListener('click',e=>{const n=e.target.closest('.ve-grab');if(!n)return;e.preventDefault();e.stopPropagation();this.veChoose(this.veList().find(x=>x.key===n.dataset.row));});
  view.addEventListener('pointerdown',e=>{
   if(e.button!==0&&e.button!==1||e.target.closest('.ve-zoom'))return;
   const n=e.target.closest('.ve-grab'), point=this.veClient(e,plane), mode=this.veMode;
   if(mode==='pan'||e.button===1){
    e.preventDefault();e.stopPropagation();this.veGesture={id:e.pointerId,kind:'pan',start:[e.clientX,e.clientY],offset:[...this.veOffset]};view.setPointerCapture(e.pointerId);view.focus({preventScroll:true});return;
   }
   const bounds=plane.getBoundingClientRect(), inImage=e.clientX>=bounds.left&&e.clientX<=bounds.right&&e.clientY>=bounds.top&&e.clientY<=bounds.bottom;
   if(['place','ends','relocate'].includes(mode)&&inImage){e.preventDefault();e.stopPropagation();if(mode==='place')this.vePlace(this.veChosen,point);else if(this.veSelected()){if(mode==='ends')this.veMarkEnds(this.veSelected(),point);else this.veRelocate(this.veSelected(),point);}return;}
   if(mode||!n||this.mode!=='marker')return;
   const row=this.veList().find(x=>x.key===n.dataset.row);if(!row)return;
   e.preventDefault();e.stopPropagation();this.veChoose(row,false);n.focus({preventScroll:true});const what=n.dataset.what;
   const coords=what==='control'?this.veControl(row):what==='effect'?this.veEffect(row):genieShutterEnds(row.item)[what==='a'?0:1];
   this.veGesture={kind:'handle',id:e.pointerId,row,what,draft:structuredClone(this.draft),point,coords,dimensions:[bounds.width,bounds.height],start:[e.clientX,e.clientY]};view.setPointerCapture(e.pointerId);
  },true);
  view.addEventListener('pointermove',e=>{
   const g=this.veGesture;if(!g||e.pointerId!==g.id)return;
   if(g.kind==='pan'){this.veOffset=g.offset.map((x,i)=>x+[e.clientX,e.clientY][i]-g.start[i]);fit();return;}
   if(!g.moved&&Math.hypot(e.clientX-g.start[0],e.clientY-g.start[1])<3)return;g.moved=true;
   const p=g.coords.map((v,i)=>vePct(v+([e.clientX,e.clientY][i]-g.start[i])*100/g.dimensions[i]));
   this.veSet(g.row,g.what,p);this.vePaint();
  });
  const finish=(e,cancel)=>{
   const g=this.veGesture;if(!g||e.pointerId!==g.id)return;this.veGesture=null;
   if(g.kind==='pan'){if(cancel){this.veOffset=g.offset;fit();}return;}
   if(cancel&&g.moved){this.draft=g.draft;this.draw();return;}
   if(g.moved){this.change();this.updateSurface();}this.vePaint();this.veInspector();
  };
  view.addEventListener('pointerup',e=>finish(e,false));view.addEventListener('pointercancel',e=>finish(e,true));view.addEventListener('lostpointercapture',e=>finish(e,true));
  view.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';});
  view.addEventListener('drop',e=>{e.preventDefault();const id=e.dataTransfer.getData('application/x-genie-entity');const r=plane.getBoundingClientRect();if(id&&veBound(this,id)&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)this.vePlace(id,this.veClient(e,plane));});
 },
 veDraw(){
  const root=this.shadowRoot,t=this.t,c=VE_COPY[this.lang],d=this.draft,f=this.floor,r=this.room;
  this._editorPreview?.dispose();this._editorPreview=null;this.veResize?.disconnect();
  if(!this.veSnapshot){this.veSnapshot=structuredClone(d);this.veSaved=structuredClone(d);}
  const openShutters=new Set([...root.querySelectorAll('[data-edit-shutter][open]')].map(x=>x.dataset.editShutter));
  const openSections=new Set([...root.querySelectorAll('.ve-settings-group[open]')].map(x=>x.id));
  if(!this.veList().some(x=>x.key===this.veSelection)){this.veSelection=null;this.veSheet=false;}
  const art=f&&d.assets[f.image], box=editDOM('section',{className:'edit visual-editor',dir:this.lang==='he'?'rtl':'ltr',lang:this.lang});
  const bar=editDOM('header',{className:'ve-bar'}), start=editDOM('div',{className:'ve-cluster ve-floortitle'}), tools=editDOM('div',{className:'ve-cluster ve-cluster-mid'}), end=editDOM('div',{className:'ve-cluster ve-cluster-end'}), history=editDOM('span',{className:'ve-cluster ve-history',dir:box.dir});
  const switchFloor=i=>{const focused=root.activeElement?.id;this.floorIx=i;this.roomIx=0;this.points=[];this.mode='marker';this.veSelection=null;this.veSheet=false;this.veMode='';this.veEndpoints=[];this.veZoom=1;this.veOffset=[0,0];this.draw();if(focused)root.getElementById(focused)?.focus();};
  const floorSelector=this.choice(t.floor,d.scene.floors.map(x=>x.label),this.floorIx,switchFloor);floorSelector.querySelector('select').id='ve-floor';start.append(editDOM('h2',{},t.title),floorSelector);
  const addFloor=()=>{this.veDialog='';this.veSelection=null;this.veMode='';this.veZoom=1;this.veOffset=[0,0];this.addFloor();};
  const addRoom=()=>{this.veDialog='';this.veMode='';this.addRoom();if(this.room){this.veSelection=`room:${this.room.id}`;this.vePaint();this.veInspector();}};
  const choose=this.veTool('ve-add',c.add,'plus',()=>this.veOpen('add'),{disabled:!art});
  const pan=this.veTool('ve-pan',c.pan,'hand',()=>{this.veMode=this.veMode==='pan'?'':'pan';this.mode='marker';this.points=[];this.draw();root.getElementById('ve-pan')?.focus();},{iconOnly:true,pressed:this.veMode==='pan',disabled:!art});
  const sim=this.veTool('ve-sim',this.veSimulation?c.previewStop:c.preview,'eye',()=>{this.veSimulation=!this.veSimulation;this.draw();root.getElementById('ve-sim')?.focus();if(this.veSimulation)this.notice(c.simulation);},{pressed:this.veSimulation,disabled:!art});
  const settings=this.veTool('ve-settings-button',c.setting,'settings',()=>this.veOpen('settings'),{iconOnly:true});
  const inventory=this.veTool('ve-inventory',VE_INVENTORY[this.lang].title,'list',()=>this.veOpen('inventory'));
  tools.append(choose,inventory,pan,sim,settings);
  history.append(this.veTool('ve-undo',c.undo,'undo',()=>this.veReplay(false),{iconOnly:true}),this.veTool('ve-redo',c.redo,'redo',()=>this.veReplay(true),{iconOnly:true}));
  end.append(history,this.veTool('save',c.save,'check',()=>this.save(),{disabled:this.saving||this.viewerBusy||!f}));bar.append(start,tools,end);box.append(bar);
  const feedback=editDOM('div',{className:'ve-feedback'});feedback.append(editDOM('p',{id:'messages',className:'messages',role:'status'}),editDOM('span',{className:'ve-simulation',hidden:!this.veSimulation},c.simulation),editDOM('span',{id:'draft-flag',className:'drawing-info'},this.dirty?t.draft:''));box.append(feedback);
  const main=editDOM('div',{className:'ve-main'}),work=editDOM('section',{className:'ve-work'}),panel=editDOM('aside',{className:'ve-inspector'});
  const view=editDOM('div',{className:`ve-view${this.veMode==='pan'?' ve-pan':''}${['ends','place','relocate'].includes(this.veMode)||this.mode!=='marker'?' ve-draw':''}`,tabIndex:0});view.setAttribute('aria-label',t.canvas);work.append(view);
  const options=editDOM('div',{className:'record-options'}),roomOptions=editDOM('div',{className:'record-options'});
  main.append(work,panel);box.append(main);
  if(art){
   const plane=editDOM('div',{className:'ve-plane'}),img=editDOM('img',{src:art,alt:f.label,draggable:false});plane.append(img);view.append(plane);if(r)this.drawSurface(plane,f,r);this.veCanvas(view,plane,img);
  }else{
   const empty=editDOM('div',{className:'ve-empty'});empty.append(editDOM('h3',{},t.building));
   if(!f)empty.append(this.veTool('add-floor',t.addFloor,'plus',addFloor));view.append(empty);
  }
  if(f){
   const input=editDOM('input',{id:'upload',type:'file',accept:'image/png,image/jpeg,image/webp'});const upload=this.field(art?c.background:t.upload,input);upload.className='upload-control';
   (art?options:view.querySelector('.ve-empty')).append(upload);
   input.addEventListener('change',async()=>{const n=this.seq;try{const result=await localRaster(input.files[0]);if(n!==this.seq||!d.scene.floors.includes(f))return;
    if(d.scene.floors.some(other=>other!==f&&other.image===f.image)){let id='art-'+f.id,i=1;while(d.assets[id])id='art-'+f.id+'-'+i++;f.image=id;}
    d.assets[f.image]=result.image;f.sourceSize=result.size;this.veZoom=1;this.veOffset=[0,0];this.veDialog='';this.change();this.draw();this.notice(t.imageDone);
   }catch{if(n===this.seq)this.notice(t.badImage);}});
   options.append(this.text(t.floorName,f.label,v=>{f.label=v;f.short=v;delete f.labelEn;const s=floorSelector.querySelector('select')?.selectedOptions[0];if(s)s.textContent=v;}),this.button('remove-floor',t.removeFloor,()=>{this.veSelection=null;this.veMode='';this.veZoom=1;this.veOffset=[0,0];this.removeFloor();},{className:'danger'}));
  }
  const picker=this.veDialogFrame('add',c.add);
  if(art){
   const entity=this.veEntities([...GENIE_PLACE_DOMAINS,'cover'],this.veChosen,false);entity.id='ve-entity';entity.addEventListener('change',()=>{this.veChosen=entity.value;});
   const filter=editDOM('input',{id:'ve-entity-filter',type:'search',placeholder:c.search});filter.addEventListener('input',()=>{const needle=filter.value.trim().toLocaleLowerCase(this.lang);for(const opt of entity.options)opt.hidden=!!opt.value&&needle!==''&&!opt.textContent.toLocaleLowerCase(this.lang).includes(needle)&&!opt.value.includes(needle);});
   const place=this.veTool('ve-place',c.place,'plus',()=>{if(!this.veChosen||entity.selectedOptions[0]?.hidden){entity.focus();return;}this.veMode='place';this.mode='marker';this.points=[];this.veDialog='';this.veSheet=false;this.draw();this.notice(c.placeHint);root.querySelector('.ve-view')?.focus();});
   const actions=editDOM('div',{className:'ve-chooser-actions'});actions.append(place,this.veTool('add-room',t.addRoom,'room',addRoom));picker.append(this.field(c.search,filter),this.field(c.device,entity),actions);
   // The Add control also becomes a native desktop drag source after an entity is selected.
   choose.draggable=!!this.veChosen;choose.addEventListener('dragstart',e=>{if(!this.veChosen){e.preventDefault();return;}e.dataTransfer.setData('application/x-genie-entity',this.veChosen);e.dataTransfer.effectAllowed='copy';});
   const panOrPlace=e=>{if(e.target!==view||e.key!=='Enter'||!['place','ends','relocate'].includes(this.veMode))return;e.preventDefault();const point=this.veCursor??[50,50];if(this.veMode==='place')this.vePlace(this.veChosen,point);else{const row=this.veSelected();if(row){if(this.veMode==='ends')this.veMarkEnds(row,point);else this.veRelocate(row,point);}}};view.addEventListener('keydown',panOrPlace);
   if(r){
    roomOptions.append(this.choice(t.room,f.rooms.map(x=>x.name),this.roomIx,i=>{this.roomIx=i;this.mode='marker';this.veMode='';this.veSelection=`room:${f.rooms[i].id}`;this.veDialog='';this.draw();}));
    roomOptions.append(this.button('remove-room',t.removeRoom,()=>this.removeRoom(),{className:'danger'}),this.entities(t.lamp,'lights',r.id,['light','switch'],0),this.entities(t.device,'devices',r.id,['climate','media_player','vacuum','camera','lock','sensor','binary_sensor','cover'],12));
    const row=editDOM('div',{className:'draw-tools'});for(const [mode,title] of [['polygon',t.area],['lightPolygon',t.light],['marker',t.marker]]){const b=this.button('mode-'+mode,title,()=>{this.veDialog='';this.veMode='';this.mode=mode;this.points=[];this.cursor=[r.x,r.y];this.draw();root.getElementById('draw')?.focus();});b.setAttribute('aria-pressed',this.mode===mode);row.append(b);}
    row.append(this.button('undo',t.undo,()=>{this.points.pop();this.updateSurface();}),this.button('apply',t.apply,()=>{if(this.applyShape()&&this.mode!=='marker'){this.mode='marker';const text=root.getElementById('messages')?.textContent;this.draw();if(text)this.notice(text);}}));
    const drawing=editDOM('div',{className:'ve-draw-tools'});drawing.append(row,editDOM('p',{id:'drawing-info',className:'drawing-info'}));if(this.mode!=='marker')drawing.append(editDOM('p',{className:'guide'},t.guide));(this.mode==='marker'?roomOptions:work).append(drawing);
   }
   options.prepend(this.button('ve-add-floor',t.addFloor,addFloor));options.append(this.entities(t.cover,'covers',f.id,['cover'],0),this.entities(t.scene,'scenes',f.id,['scene'],8),this.shutterPanel(f));
  }
  const settingsPane=this.veDialogFrame('settings',c.setting);
  const part=(id,title,content)=>{const item=editDOM('details',{id,className:'ve-settings-group',open:openSections.has(id)});item.append(editDOM('summary',{},title),content);settingsPane.append(item);};
  part('ve-floor-settings',c.floorSettings,options);part('ve-room-settings',c.roomSettings,roomOptions);
  const packages=editDOM('div');packages.append(this.packagePanel(),this.viewerPanel(),this.button('preview',c.layoutPreview,()=>{this.veDialog='';this.showPreview();},{disabled:!f}));part('ve-package-settings',c.packageSettings,packages);
  box.append(picker,settingsPane,this.veDialogFrame('inventory',VE_INVENTORY[this.lang].title));
  box.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||e.target.matches('input,select,textarea'))return;if(e.key.toLowerCase()==='z'||e.key.toLowerCase()==='y'){e.preventDefault();this.veReplay(e.shiftKey||e.key.toLowerCase()==='y');}});
  root.replaceChildren(editDOM('style',{},EDIT_CSS+VIEW_CSS+PACKAGE_CSS+GENIE_EDITOR_CANVAS_CSS),box);this.updateSurface();this.vePaint();this.veInspector();this.veHistoryButtons();
  for(const el of root.querySelectorAll('[data-edit-shutter]'))el.open=openShutters.has(el.dataset.editShutter);
  if(this.veDialog==='add'||this.veDialog==='settings')root.getElementById(`ve-dialog-${this.veDialog}`)?.showModal();
 }
};
