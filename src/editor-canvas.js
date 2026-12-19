const VE_COPY={
 en:{relocate:'Place by tapping',relocateEffect:'Place effect by tapping',moveHint:'Tap the map to move this point.',add:'Add',save:'Save',search:'Search devices',properties:'Properties',close:'Close',floorSettings:'Floor and background',roomSettings:'Rooms and devices',packageSettings:'Import, export and access',layoutPreview:'Open layout preview',undo:'Undo',redo:'Redo',pan:'Pan',place:'Place on map',source:'Source image',device:'Device',entity:'Entity',icon:'Icon',kind:'Device type',coords:'Control position',effect:'Effect position',endpointA:'Window endpoint A',endpointB:'Window endpoint B',angle:'Window angle',length:'Window length',effectMove:'Move effect',endpoints:'Set window ends',chooseEndA:'Tap the first end of the window.',chooseEndB:'Tap the other end of the window.',placeHint:'Tap the map where the control should go.',duplicate:'This entity already has a control on this floor.',noEntity:'Choose a device first.',settings:'Map settings, room shapes and access',background:'Replace background',fit:'Fit',zoomIn:'Zoom in',zoomOut:'Zoom out',preview:'Simulate state',previewStop:'Stop simulation',off:'Off',on:'On',shadePosition:'Shade opening',simulation:'Preview only. No commands are sent.',selected:'Selected on map',floor:'Floor plan',idle:'Select a control on the image.',position:'Position',placeholder:'Choose an entity',remove:'Remove placement',shortKeys:'Arrow keys move one source pixel. Shift + arrows move ten.',setting:'Map settings',style:{auto:'Automatic',light:'Light',fan:'Fan',switch:'Switch',device:'Other device',shade:'Shade',climate:'Climate',media:'Media',sensor:'Sensor',lock:'Lock',camera:'Camera',vacuum:'Vacuum',scene:'Scene'}},
 he:{relocate:'מקם בלחיצה',relocateEffect:'מקם אפקט בלחיצה',moveHint:'לחץ על המפה במיקום החדש.',add:'הוסף',save:'שמור',search:'חיפוש מכשירים',properties:'מאפיינים',close:'סגור',floorSettings:'קומה ורקע',roomSettings:'חדרים ומכשירים',packageSettings:'ייבוא, ייצוא והרשאות',layoutPreview:'פתח תצוגת מפה',undo:'ביטול',redo:'שחזור',pan:'הזזה',place:'הצב על המפה',source:'תמונת מקור',device:'מכשיר',entity:'ישות',icon:'סמל',kind:'סוג מכשיר',coords:'מיקום הכפתור',effect:'מיקום האפקט',endpointA:'קצה א׳ של החלון',endpointB:'קצה ב׳ של החלון',angle:'זווית החלון',length:'אורך החלון',effectMove:'הזז אפקט',endpoints:'סמן קצות חלון',chooseEndA:'לחץ על הקצה הראשון של החלון.',chooseEndB:'לחץ על הקצה השני של החלון.',placeHint:'לחץ על המפה במקום שבו תרצה את הכפתור.',duplicate:'לישות הזאת כבר יש כפתור בקומה.',noEntity:'בחר קודם מכשיר.',settings:'הגדרות מפה, צורות חדרים והרשאות',background:'החלפת רקע',fit:'התאמה',zoomIn:'הגדל',zoomOut:'הקטן',preview:'הדמיית מצב',previewStop:'סיום הדמיה',off:'כבוי',on:'פעיל',shadePosition:'פתיחת התריס',simulation:'הדמיה בלבד. לא נשלחות פקודות.',selected:'נבחר במפה',floor:'תוכנית קומה',idle:'בחר כפתור בתמונה.',position:'מיקום',placeholder:'בחירת ישות',remove:'הסר מהמפה',shortKeys:'חץ מזיז פיקסל אחד בתמונת המקור. שיפט וחץ מזיזים עשרה.',setting:'הגדרות המפה',style:{auto:'אוטומטי',light:'תאורה',fan:'ונטה',switch:'מתג',device:'מכשיר אחר',shade:'תריס',climate:'מיזוג',media:'מדיה',sensor:'חיישן',lock:'מנעול',camera:'מצלמה',vacuum:'שואב',scene:'תרחיש'}}
};
const VE_INVENTORY={en:{title:'Devices',all:'All',placed:'On map',linked:'Linked, no pin',unmapped:'Not mapped',labels:'Show switch names on the map',empty:'No matching devices',unknown:'Device no longer reported by Home Assistant',show:'Select on the map'},he:{title:'מכשירים',all:'הכול',placed:'על המפה',linked:'משויך, ללא סמן',unmapped:'טרם מופה',labels:'הצג שמות מתגים על המפה',empty:'אין מכשירים מתאימים',unknown:'המכשיר לא מופיע כעת ב־Home Assistant',show:'בחר במפה'}};
const VE_GLYPHS={list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12 4 4L19 6"/>',undo:'<path d="m8 5-5 5 5 5M3 10h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="m16 5 5 5-5 5m5-5H10a5 5 0 0 0 0 10h3"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2.5 6-6 6h-2a5 5 0 0 1-4-2l-4-5a1.5 1.5 0 0 1 2.4-1.8L8 14"/>',settings:'<path d="M4 7h16M4 12h16M4 17h16M8 4v6m8-1v6m-5-1v6"/>',room:'<path d="M4 4h16v16H4zM4 13h6m6 0h4M13 4v5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',fit:'<path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"/>'};
VE_GLYPHS.overlap='<path d="M3 3h11v11H3zM10 10h11v11H10zM10 14h4v-4"/>';
const veGlyph=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VE_GLYPHS[k]}</svg>`;
const vePct=n=>Math.max(0,Math.min(100,Number(Number(n).toFixed(6))));
const veSize=(f,img)=>f?.sourceSize??(img?.naturalWidth?[img.naturalWidth,img.naturalHeight]:null);
const vePoint=(pair,el)=>{el.style.left=pair[0]+'%';el.style.top=pair[1]+'%';};
const veIcon=(style,key)=>style[key]??style.device;
const veArrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
const veSame=(a,b)=>a.every((v,i)=>v===b[i]);
const VE_CHECK={
 en:{live:'Live test',exit:'Exit live test',warning:'Live test is on. Tapping a marker can control a real device.',unbound:'Not linked to an entity',only:'Unassigned only',empty:'No unassigned markers on this floor.',remove:'Remove from map',removed:'Removed from the draft. Undo restores it.',lastRoom:'Room removed from the draft. Add a room or undo before saving.',unavailable:'Unavailable',unknown:'Unknown',failed:'Home Assistant did not accept this action.',how:'Choose a linked marker to check its live state.'},
 he:{live:'בדיקה חיה',exit:'צא מבדיקה חיה',warning:'בדיקה חיה פעילה. לחיצה על סמן יכולה להפעיל מכשיר אמיתי.',unbound:'לא משויך לישות',only:'רק לא משויכים',empty:'אין סמנים לא משויכים בקומה הזאת.',remove:'מחק מהמפה',removed:'הסמן הוסר מהטיוטה. אפשר לבטל את המחיקה.',lastRoom:'החדר הוסר מהטיוטה. לפני השמירה הוסף חדר או בטל את המחיקה.',unavailable:'לא זמין',unknown:'לא ידוע',failed:'הפעולה לא התקבלה ב־Home Assistant.',how:'בחר סמן משויך כדי לראות את מצב המכשיר.'}
};
Object.assign(VE_GLYPHS,{bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8z"/>',filter:'<path d="M3 5h18l-7 8v5l-4 2v-7z"/>',trash:'<path d="M4 7h16m-10-3h4m-8 3 1 13h10l1-13M10 10v7m4-7v7"/>',warning:'<path d="m12 3 10 17H2L12 3zm0 6v4m0 3h.01"/>'});
const VE_TEST={en:{test:'Test',title:'Test device',return:'Back to devices',warning:'These controls can act on the real device. No marker is added.',on:'Turn on',off:'Turn off',native:'Open Home Assistant controls',read:'Read-only device.',wait:'Waiting for Home Assistant…'},he:{test:'בדוק',title:'בדיקת מכשיר',return:'חזרה למכשירים',warning:'הפקדים יכולים להפעיל מכשיר אמיתי. לא יתווסף סמן למפה.',on:'הדלק',off:'כבה',native:'פתח פקדים ב־Home Assistant',read:'אפשר לראות את המצב בלבד.',wait:'ממתין ל־Home Assistant…'}};
const veTextTarget=target=>target.matches('input,select,textarea')||target.isContentEditable;
const veBindingGroup={room:'lights',shade:'shutters',device:'placements'};
const veBindingDomains={room:['light','switch'],shade:['cover'],device:GENIE_PLACE_DOMAINS};
const veBound=(e,id)=>e._hass?.states&&Object.hasOwn(e._hass.states,id)?e._hass.states[id]:undefined;

const visualEditorMethods={
 veReset(){this.veHistory=[];this.veFuture=[];this.veSnapshot=null;this.veGesture=null;this.veSelection=null;this.veMode='';this.veEndpoints=[];this.veZoom=1;this.veOffset=[0,0];this.veChosen='';this.veSwitchNames=false;this.veSimulation=false;this.veSimStates=new Map();this.veLive=false;this.veLiveRow=null;this.veLiveEpoch=0;this.veUnassigned=false;this.veInventoryTest=null;this.veInventoryResume=null;this.veSettings=false;this.veSheet=false;this.veDialog='';this.veCursor=[50,50];this.veResize?.disconnect();this.veResize=null;this.veSaved=null;},
 veTool(id,label,glyph,fn,{iconOnly=false,pressed,disabled=false}={}){const b=this.button(id,'',fn,{disabled,className:iconOnly?'ve-icon-only':''});b.innerHTML=veGlyph(glyph);b.append(editDOM('span',{className:'ve-text'},label));b.title=label;b.setAttribute('aria-label',label);if(pressed!==undefined)b.setAttribute('aria-pressed',pressed);return b;},
 veOpen(which){const dlg=this.shadowRoot.getElementById(`ve-dialog-${which}`);if(!dlg||dlg.open)return;this.veDialog=which;if(which==='inventory')this.veFillInventory(dlg);dlg.showModal();if(which==='inventory'&&!matchMedia('(pointer:coarse)').matches)dlg.querySelector('input[type=search]')?.focus({preventScroll:true});},
 veDialogFrame(which,title){const c=VE_COPY[this.lang], dlg=editDOM('dialog',{id:`ve-dialog-${which}`,className:'ve-dialog',dir:this.lang==='he'?'rtl':'ltr'});const header=editDOM('header',{className:'ve-dialog-head'}), label=editDOM('h3',{id:`ve-dialog-${which}-label`},title);dlg.setAttribute('aria-labelledby',label.id);header.append(label,this.veTool(`ve-close-${which}`,c.close,'close',()=>dlg.close(),{iconOnly:true}));dlg.append(header,editDOM('p',{id:`ve-modal-feedback-${which}`,className:'messages ve-modal-feedback',role:'status'}));dlg.addEventListener('close',()=>{if(dlg.isConnected&&this.veDialog===which)this.veDialog='';if(which==='inventory'&&!dlg.open)this.veInventoryTest=null;});return dlg;},
 veRemember(){
  if(!this.draft||this.veGesture)return;
  if(!this.veSnapshot){this.veSnapshot=structuredClone(this.draft);return;}
  if(JSON.stringify(this.veSnapshot)===JSON.stringify(this.draft))return;
  this.veHistory.push(this.veSnapshot);if(this.veHistory.length>25)this.veHistory.shift();
  this.veFuture=[];this.veSnapshot=structuredClone(this.draft);this.veHistoryButtons();
 },
 veHistoryButtons(){const r=this.shadowRoot,u=r.getElementById('ve-undo'),d=r.getElementById('ve-redo');if(u)u.disabled=this.veLive||!this.veHistory.length;if(d)d.disabled=this.veLive||!this.veFuture.length;},
 veReplay(redo){
  const from=redo?this.veFuture:this.veHistory,to=redo?this.veHistory:this.veFuture;if(!from.length||this.saving||this.veGesture||this.veLive)return;
  to.push(structuredClone(this.draft));this.draft=from.pop();this.veSnapshot=structuredClone(this.draft);
  this.floorIx=Math.max(0,Math.min(this.floorIx,this.draft.scene.floors.length-1));this.roomIx=Math.max(0,Math.min(this.roomIx,(this.floor?.rooms?.length??1)-1));
  this.veMode='';this.veEndpoints=[];this.mode='marker';this.points=[];this.dirty=JSON.stringify(this.draft)!==JSON.stringify(this.veSaved);this.draw();this.shadowRoot.getElementById(redo?'ve-redo':'ve-undo')?.focus();
 },
 veList(){const f=this.floor;if(!f)return [];return [...f.rooms.map(item=>({key:`room:${item.id}`,item,group:'room'})),...(f.shutters||[]).map(item=>({key:`shade:${item.id}`,item,group:'shade'})),...(f.placements||[]).map(item=>({key:`device:${item.id}`,item,group:'device'}))];},
 veSelected(){return this.veList().find(x=>x.key===this.veSelection)??null;},
 veBinding(row){return this.draft.bindings[veBindingGroup[row.group]]?.[row.item.id];},
 veAssigned(row){return veBindingDomains[row.group].includes(entityDomain(this.veBinding(row)));},
 veVisibleRows(){return this.veList().filter(row=>this.veLive||this.veSimulation?this.veAssigned(row):!this.veUnassigned||!this.veAssigned(row));},
 veSetLive(next){
  if(next&&(!this.floor||this.saving||this.viewerBusy||this.veGesture||this.mode!=='marker'||!this.veSessionReady()))return;
  this.veLiveEpoch++;this.veLive=next;this.veLiveRow=null;this.veSimulation=false;this.veMode='';this.veEndpoints=[];this.veCursorVisible=false;this.veDialog='';this.draw();this.shadowRoot.getElementById('ve-live')?.focus({preventScroll:true});
 },
 veSessionReady(){const h=this._hass;return this.isConnected&&h?.user?.is_admin===true&&h?.connected!==false&&!!this.session&&this.session.id===h.user.id&&this.session.connection===h.connection&&typeof h.callService==='function';},
 veLiveText(row){return this.veDeviceText(this.veBinding(row));},
 veDeviceText(id){
  const label=VE_CHECK[this.lang], value=veBound(this,id);
  if(!value||value.state==='unavailable')return label.unavailable;
  if(!live(value))return label.unknown;
  let state;try{if((this._hass.language||'en').toLowerCase().startsWith(this.lang))state=this._hass.formatEntityState?.(value)}catch{}
  if(!state||state===value.state){if(['on','off'].includes(value.state))state=VE_COPY[this.lang][value.state];else if(this.lang==='he'&&Object.hasOwn(HA_HE_STATES,value.state))state=HA_HE_STATES[value.state];}
  const pos=entityDomain(id)==='cover'?percent(value.attributes?.current_position):null;
  const unit=value.attributes?.unit_of_measurement;
  return String(state||(value.state+(typeof unit==='string'&&unit?' '+unit:''))).slice(0,120)+(pos!==null?` · ${pos}%`:'');
 },
 veUpdateLive(){const el=this.shadowRoot.getElementById('ve-live-state');if(!el)return;const row=this.veList().find(r=>r.key===this.veLiveRow);const text=row?`${this.veName(row)}: ${this.veLiveText(row)}`:VE_CHECK[this.lang].how;if(el.textContent!==text)el.textContent=text;},
 async veActLive(row){
  if(!this.veLive||!row||!this.veSessionReady()||!this.veAssigned(row))return;
  const h=this._hass,id=this.veBinding(row),domain=entityDomain(id),value=veBound(this,id),seq=this.seq,epoch=this.veLiveEpoch;
  this.veLiveRow=row.key;this.veUpdateLive();this.notice('');
  try{
   if(domain==='scene'&&sceneReady(value)){await h.callService('scene','turn_on',{entity_id:id});return;}
   if(!live(value))return;
   if(['light','switch','fan'].includes(domain)){if(['on','off'].includes(value.state))await h.callService(domain,'toggle',{entity_id:id});return;}
   if(!['sensor','binary_sensor'].includes(domain))this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
  }catch{if(this.seq===seq&&this.veLiveEpoch===epoch&&this.veLive)this.notice(VE_CHECK[this.lang].failed);}
 },
 veRemove(row){
  if(!row||this.veLive||this.saving||this.veGesture)return;
  const f=this.floor,id=row.item.id,collection={room:'rooms',shade:'shutters',device:'placements'}[row.group];
  const i=f?.[collection]?.indexOf(row.item)??-1;if(i<0)return;
  f[collection].splice(i,1);delete this.draft.bindings[veBindingGroup[row.group]][id];
  if(row.group==='room'){delete this.draft.bindings.devices[id];this.roomIx=Math.max(0,Math.min(this.roomIx,f.rooms.length-1));this.eraseUnusedAssets();}
  this.veSimStates.delete(row.key);this.veSelection=null;this.veSheet=false;this.veMode='';this.veEndpoints=[];this.mode='marker';this.points=[];this.change();this.draw();
  this.notice(VE_CHECK[this.lang][f.rooms.length?'removed':'lastRoom']);this.shadowRoot.querySelector('.ve-view')?.focus({preventScroll:true});
 },
 veInventory(){
  const d=this.draft, states=this._hass?.states??{}, groups=['lights','covers','shutters','devices','scenes','placements'], linked=new Set(), placed=new Set(), rows=[];
  for(const section of groups)for(const val of Object.values(d.bindings[section]??{}))for(const id of Array.isArray(val)?val:[val]){const entity=section==='scenes'?quickID(id):id;if(typeof entity==='string'&&entityDomain(entity)!=='script')linked.add(entity);}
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
  this.mode='marker';this.points=[];this.veEndpoints=[];this.veCursorVisible=false;this.veUnassigned=false;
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
 veRefreshInventoryTest(){
  const test=this.veInventoryTest;if(!test||!test.tray.isConnected||test.tray.hidden)return;
  const id=test.id,d=entityDomain(id),value=veBound(this,id),ready=this.veSessionReady()&&live(value);
  const text=this.veDeviceText(id);if(test.state.textContent!==text)test.state.textContent=text;
  if(test.on){test.on.disabled=!ready||test.pending||value.state!=='off';test.off.disabled=!ready||test.pending||value.state!=='on';}
  if(test.native)test.native.disabled=!(ready||(d==='scene'&&this.veSessionReady()&&sceneReady(value)));
 },
 async veInventoryPower(test,next){
  if(test!==this.veInventoryTest||test.pending||!this.veSessionReady()||!['on','off'].includes(next))return;
  const id=test.id,domain=entityDomain(id),value=veBound(this,id);
  if(!['light','switch','fan'].includes(domain)||!['on','off'].includes(value?.state)||value.state===next)return;
  test.pending=true;test.feedback.textContent=VE_TEST[this.lang].wait;this.veRefreshInventoryTest();
  try{await this._hass.callService(domain,next==='on'?'turn_on':'turn_off',{entity_id:id});if(this.veInventoryTest===test)test.feedback.textContent='';}
  catch{if(this.veInventoryTest===test)test.feedback.textContent=VE_CHECK[this.lang].failed;}
  finally{if(this.veInventoryTest===test){test.pending=false;this.veRefreshInventoryTest();}}
 },
 veFillInventory(dlg){
  const c=VE_COPY[this.lang], v=VE_INVENTORY[this.lang], labels=VE_TEST[this.lang], r=this.veInventory();
  const resume=this.veInventoryResume;this.veInventoryResume=null;this.veInventoryTest=null;
  dlg.querySelector('.ve-inventory-content')?.remove();dlg.querySelector('.ve-inventory-test')?.remove();
  const panel=editDOM('div',{className:'ve-inventory-content'}), search=editDOM('input',{id:'ve-inventory-search',type:'search',placeholder:c.search});search.setAttribute('aria-label',c.search);
  const tabs=editDOM('div',{className:'ve-inventory-filters',role:'group','aria-label':v.title}), results=editDOM('ul',{className:'ve-inventory-rows',id:'ve-inventory-results'});let active=resume?.active??'all';search.value=resume?.query??'';
  const labelCheck=editDOM('input',{type:'checkbox',id:'ve-show-switch-names'});labelCheck.checked=this.veSwitchNames;labelCheck.addEventListener('change',()=>{this.veSwitchNames=labelCheck.checked;this.vePaint();});
  const labelWrap=editDOM('label',{className:'ve-inventory-label'},v.labels);labelWrap.prepend(labelCheck);
  const tray=editDOM('section',{className:'ve-inventory-test',hidden:true});
  const back=()=>{const test=this.veInventoryTest;if(!test)return;this.veInventoryTest=null;tray.hidden=true;panel.hidden=false;results.scrollTop=test.scroll;test.opener.focus({preventScroll:true});};
  const open=(entry,opener)=>{
   const d=entityDomain(entry.id), test={id:entry.id,opener,scroll:results.scrollTop,tray,pending:false};
   this.veInventoryTest=test;tray.replaceChildren();panel.hidden=true;tray.hidden=false;
   const title=editDOM('h4',{},labels.title+': '+entry.name), id=editDOM('bdi',{className:'ve-inventory-id',dir:'ltr'},entry.id);
   const readOnly=['sensor','binary_sensor'].includes(d), note=editDOM('p',{className:readOnly?'ve-meta':'ve-test-warning'},readOnly?labels.read:labels.warning), row=editDOM('div',{className:'ve-test-actions'});
   test.state=editDOM('output',{id:'ve-test-state',role:'status'});test.feedback=editDOM('p',{className:'messages',id:'ve-test-result',role:'status'});
   if(['light','switch','fan'].includes(d)){
    test.on=this.button('ve-test-on',labels.on,()=>this.veInventoryPower(test,'on'));
    test.off=this.button('ve-test-off',labels.off,()=>this.veInventoryPower(test,'off'));row.append(test.on,test.off);
   }else if(!readOnly){test.native=this.button('ve-test-native',labels.native,()=>{
     if(this.veInventoryTest!==test||!this.veSessionReady()||test.native.disabled)return;
     this.veInventoryResume={query:search.value,active,scroll:test.scroll};dlg.close();this.veInventoryTest=null;
     this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:entry.id},bubbles:true,composed:true}));
    });row.append(test.native);}
   const returnButton=this.button('ve-test-back',labels.return,back);
   tray.append(title,id,note,test.state,row,test.feedback,returnButton);this.veRefreshInventoryTest();returnButton.focus({preventScroll:true});
  };
  dlg.oncancel=e=>{if(this.veInventoryTest&&this.veInventoryTest.tray===tray){e.preventDefault();back();}};
  const render=()=>{
   const q=search.value.trim().toLocaleLowerCase(this.lang);const matches=r.filter(e=>(active==='all'||e.status===active)&&(!q||[e.name,e.id,e.floor,e.alias].some(x=>x?.toLocaleLowerCase(this.lang).includes(q))));
   results.replaceChildren(...matches.map(e=>{
    const li=editDOM('li',{className:'ve-inventory-item'}), available=this.floor&&this.draft.assets[this.floor.image], b=this.button('', '',()=>this.veListSelect(e),{className:'ve-inventory-row',disabled:e.status!=='placed'&&!available});
    b.dataset.entity=e.id;b.dataset.status=e.status;if(e.key)b.dataset.target=e.key;
    if(e.key===this.veSelection&&e.floorIx===this.floorIx)b.setAttribute('aria-current','true');
    b.title=e.status==='placed'?v.show:c.place;
    const glyph=editDOM('span',{className:'ve-inventory-icon','aria-hidden':'true'});glyph.innerHTML=genieCardIcon(genieDefaultIcon(entityDomain(e.id)));
    const txt=editDOM('span',{className:'ve-inventory-name'});txt.append(editDOM('bdi',{},e.alias&&e.alias!==e.name?(e.name===e.id?e.alias:e.alias+' · '+e.name):e.name),editDOM('bdi',{className:'ve-inventory-id',dir:'ltr'},e.id));
    const status=editDOM('span',{className:`ve-inventory-status ${e.status}`},v[e.status]);if(e.floor)status.append(editDOM('span',{className:'ve-inventory-floor'},e.floor));
    const probe=this.button('',labels.test,()=>open(e,probe),{className:'ve-inventory-probe'});probe.dataset.testDevice=e.id;probe.setAttribute('aria-label',`${labels.test}: ${e.name}`);
    b.append(glyph,txt,status);li.append(b,probe);return li;
   }));if(!matches.length)results.append(editDOM('li',{className:'ve-inventory-empty'},v.empty));
  };
  for(const state of ['all','placed','linked','unmapped']){const count=state==='all'?r.length:r.filter(e=>e.status===state).length;const b=this.button('',`${v[state]} (${count})`,()=>{active=state;for(const el of tabs.children)el.setAttribute('aria-pressed',String(el.dataset.filter===active));render();});b.dataset.filter=state;b.setAttribute('aria-pressed',String(state===active));tabs.append(b);}
  search.addEventListener('input',render);panel.append(search,tabs,labelWrap,results);dlg.append(panel,tray);render();if(resume)requestAnimationFrame(()=>{results.scrollTop=resume.scroll;});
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
  return (this.veSimulation?this.veSimStates.get(row.key):undefined)??initial;
 },
 vePaint(){
  const root=this.shadowRoot,o=root.querySelector('.ve-overlay');if(!o)return;
  const selected=this.veSelected(), existing=new Map([...o.querySelectorAll('.ve-grab')].map(n=>[n.dataset.handle,n]));
  const shapes=root.querySelector('.ve-links'), paint=root.querySelector('.ve-paint'), c=VE_COPY[this.lang], rect=o.getBoundingClientRect();shapes.replaceChildren();for(const el of [...paint.children])if(!el.dataset.roomMask&&!el.hasAttribute('data-genie-dim'))el.remove();
  const connect=(a,b,style)=>{shapes.append(editSVG('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:style.color,'stroke-width':style.width??2,'stroke-dasharray':style.dash??'none','stroke-linecap':'round','vector-effect':'non-scaling-stroke'}));};
  const node=(row,kind,p,icon,cls,label)=>{
   const key=row.key+':'+kind;let n=existing.get(key);existing.delete(key);
   if(!n){n=editDOM('button',{type:'button'});n.dataset.handle=key;n.dataset.row=row.key;n.dataset.what=kind;o.append(n);}
   if(n.dataset.icon!==icon){n.innerHTML=icon?genieCardIcon(icon):'';n.dataset.icon=icon;}
   const warned=kind==='control'&&!this.veLive&&!this.veSimulation&&!this.veAssigned(row);
   n.className='ve-grab '+cls+(!this.veLive&&row.key===this.veSelection?' is-selected':'');n.toggleAttribute('data-unassigned',warned);
   let badge=n.querySelector('.ve-unassigned-badge');if(warned&&!badge){badge=editDOM('span',{className:'ve-unassigned-badge','aria-hidden':'true'});badge.innerHTML=veGlyph('warning');n.append(badge);}else if(!warned)badge?.remove();
   const detail=warned?VE_CHECK[this.lang].unbound:this.veLive?this.veLiveText(row):'';
   const text=detail?`${label} · ${detail}`:label;n.setAttribute('aria-label',text);n.title=text;vePoint(p,n);return n;
  };
  const rows=this.veVisibleRows(), modes=this.veSimulation||this.veLive, maskNodes=new Map([...paint.querySelectorAll('[data-room-mask]')].map(n=>[n.dataset.roomMask,n]));
  for(const row of rows){
   const ctrl=this.veControl(row), sel=!this.veLive&&row.key===this.veSelection, val=this.vePreviewState(row), kind=this.veKind(row);
   if(row.group==='shade'){
    const ends=genieShutterEnds(row.item), [a,b]=ends;
    connect(a,b,{color:'#17212c',width:sel?7:4});connect(a,b,{color:sel?'var(--ve-accent)':'#fff',width:sel?4:2});
    const real=veBound(this,this.veBinding(row));
    if(this.veSimulation||(this.veLive&&live(real)&&(percent(real.attributes?.current_position)!==null||['open','closed'].includes(real.state)))){const closed=1-val/100;connect(a,a.map((x,i)=>x+(b[i]-x)*closed),{color:'#354242',width:sel?3:2});}
    if(sel&&this.veMode!=='ends'){
     connect(ctrl,a.map((x,i)=>(x+b[i])/2),{color:'#fff',dash:'3 4'});
     node(row,'a',a,'','ve-handle',c.endpointA);node(row,'b',b,'','ve-handle',c.endpointB);
    }
   }else{
    const ef=this.veEffect(row);
    if(sel&&['light','fan'].includes(kind)){connect(ctrl,ef,{color:'#fff',dash:'3 4'});const near=Math.hypot((ef[0]-ctrl[0])*rect.width/100,(ef[1]-ctrl[1])*rect.height/100)<36;const handle=node(row,'effect',ef,'','ve-effect'+(near?' same-spot':''),c.effect);handle.style.setProperty('--ve-ex',ef[0]>82?'-23px':'23px');handle.style.setProperty('--ve-ey',ef[1]>82?'-23px':'23px');}
    const mask=row.group==='room'&&this.draft.assets[row.item.maskAsset];
    if(modes&&kind==='light'&&mask&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(mask)){
     let n=maskNodes.get(row.item.id);maskNodes.delete(row.item.id);
     if(!n){n=genieMask(row.item.id,mask);paint.prepend(n);}else if(n._genieMaskAsset!==mask){n._genieMaskAsset=mask;n.style.setProperty('--gc-mask',`url(${mask})`);}
     const entity=this.veBinding(row),liveState=veBound(this,entity), a=liveState?.attributes, simulated=this.veSimulation&&this.veSimStates.has(row.key), known=simulated||['on','off'].includes(liveState?.state);
     const tint=entityDomain(entity)==='light'&&a?.supported_color_modes?.some?.(m=>HA_RGB.includes(m))?a.rgb_color:null;
     geniePaintMask(n,known?(val?'on':'off'):'unknown',tint);
    }
    if(modes&&val&&kind==='fan'){
     const p=editDOM('span',{className:'gc-fan-effect'});vePoint(ef,p);p.innerHTML=genieCardIcon('fan');paint.append(p);
    }
   }
   const control=node(row,'control',ctrl,this.veIcon(row),'ve-control',this.veName(row));
   const id=this.veBinding(row),value=veBound(this,id);control.toggleAttribute('data-live-unavailable',this.veLive&&!(entityDomain(id)==='scene'?sceneReady(value):live(value)));
   if(modes&&kind==='light'){
    const bound=this.veBinding(row), reported=veBound(this,bound)?.state;
    control.dataset.simLight=(this.veSimulation&&this.veSimStates.has(row.key))||['on','off'].includes(reported)?(val?'on':'off'):'unknown';
   }else delete control.dataset.simLight;
  }
  if(this.veEndpoints.length){const [x,y]=this.veEndpoints[0];shapes.append(editSVG('circle',{cx:x,cy:y,r:.8,fill:'var(--ve-accent)',stroke:'#fff','vector-effect':'non-scaling-stroke'}));}
  if(['place','ends','relocate','music'].includes(this.veMode)&&this.veCursorVisible){const [x,y]=this.veCursor;shapes.append(editSVG('circle',{cx:x,cy:y,r:1.1,fill:'none',stroke:'#fff','stroke-width':2,'vector-effect':'non-scaling-stroke'}));}
  for(const n of maskNodes.values())n.remove();genieShadows(paint);
  for(const n of existing.values())n.remove();this.vePaintSwitchNames(o,rows);
  const empty=root.getElementById('ve-filter-empty');if(empty)empty.hidden=!(this.veUnassigned&&!modes&&rows.length===0);this.veUpdateLive();
 },
 veInspector(){
  const panel=this.shadowRoot.querySelector('.ve-inspector');if(!panel)return;
  const row=this.veLive?null:this.veSelected(), c=VE_COPY[this.lang], checks=VE_CHECK[this.lang], size=this.veImageSize();
  panel.replaceChildren();panel.toggleAttribute('data-picked',!!row);panel.parentElement.classList.toggle('has-selection',!!row);
  panel.classList.toggle('is-open',this.veSheet);
  if(!row)return;
  const head=editDOM('div',{className:'ve-details-head'}), topic=editDOM('div');topic.append(editDOM('p',{className:'ve-topic'},c.selected),editDOM('h3',{},this.veName(row)));const sheet=this.veTool('ve-sheet',c.properties,this.veSheet?'down':'up',()=>{this.veSheet=!this.veSheet;this.veInspector();this.shadowRoot.getElementById('ve-sheet')?.focus();});sheet.classList.add('ve-sheet-button');sheet.setAttribute('aria-expanded',this.veSheet);sheet.setAttribute('aria-controls','ve-properties');head.append(topic,sheet);panel.append(head);
  const body=editDOM('div',{className:'ve-body',id:'ve-properties'}),stack=editDOM('div',{className:'ve-fields'});body.append(stack);panel.append(body);
  if(row.group==='room')stack.append(this.text(this.t.roomName,row.item.name,v=>{row.item.name=v;delete row.item.nameEn;this.vePaint();}));
  const group={room:'lights',shade:'shutters',device:'placements'}[row.group], kinds={room:['light','switch'],shade:['cover'],device:GENIE_PLACE_DOMAINS}[row.group];
  const ent=this.veEntities(kinds,this.veBinding(row));ent.id='ve-bound';ent.addEventListener('change',()=>{if(ent.value)this.draft.bindings[group][row.item.id]=ent.value;else delete this.draft.bindings[group][row.item.id];this.change();if(this.veUnassigned&&this.veAssigned(row)){this.veSelection=null;this.veSheet=false;this.draw();this.shadowRoot.getElementById('ve-unassigned')?.focus();}else this.vePaint();});stack.append(this.field(c.entity,ent));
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
  stack.append(this.veTool('ve-remove',checks.remove,'trash',()=>this.veRemove(row)));
 },
 veSetPlayer(point){
  if(!this.floor||this.veLive||this.saving)return;
  if(point)this.floor.nowPlaying=point.map(vePct);else delete this.floor.nowPlaying;
  this.veMode='';this.veDialog='';this.veCursorVisible=false;this.change();this.draw();
 },
 veCanvas(view,plane,img){
  if(this.floor.nowPlaying){
   const preview=editDOM('div',{className:'ve-music-preview'},this.lang==='he'?'♫  מתנגן עכשיו':'♫  Now playing');
   vePoint(this.floor.nowPlaying,preview);plane.append(preview);
  }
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
   if(veTextTarget(e.target)||this.veLive)return;
   const target=e.target.closest('.ve-grab');const delta=veArrow[e.key];
   if(target&&delta){
    const row=this.veList().find(r=>r.key===target.dataset.row), k=target.dataset.what;if(!row)return;
    e.preventDefault();this.veChoose(row);const size=this.veImageSize()??[100,100];const a=k==='control'?this.veControl(row):k==='effect'?this.veEffect(row):genieShutterEnds(row.item)[k==='a'?0:1];
    const p=a.map((x,i)=>vePct(x+delta[i]*(e.shiftKey?10:1)*100/size[i]));this.veSet(row,k,p);this.change();this.vePaint();this.veInspector();
   }else if(e.key==='Escape'&&this.veMode){e.preventDefault();this.veMode='';this.veEndpoints=[];this.draw();}
   else if(delta&&this.veMode==='pan'){e.preventDefault();this.veOffset=this.veOffset.map((x,i)=>x-delta[i]*24);fit();}
   else if(delta&&['place','ends','relocate','music'].includes(this.veMode)){e.preventDefault();const size=this.veImageSize()??[100,100];this.veCursor=this.veCursor.map((x,i)=>vePct(x+delta[i]*100*(e.shiftKey?25:5)/size[i]));this.veCursorVisible=true;this.vePaint();}
  };
  view.addEventListener('keydown',keydown);
  let press=null;
  overlay.addEventListener('click',e=>{const n=e.target.closest('.ve-grab');if(!n)return;e.preventDefault();e.stopPropagation();const row=this.veVisibleRows().find(x=>x.key===n.dataset.row);if(this.veLive){if(n.dataset.what==='control'&&(!e.detail||press?.pin===n&&!press.moved))this.veActLive(row);press=null;return;}this.veChoose(row);});
  view.addEventListener('pointerdown',e=>{
   if(e.button!==0&&e.button!==1||e.target.closest('.ve-zoom'))return;
   const n=e.target.closest('.ve-grab'), point=this.veClient(e,plane), mode=this.veMode;
   if(this.veLive){press=e.button===0&&n?{pin:n,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}:null;return;}
   if(mode==='pan'||e.button===1){
    e.preventDefault();e.stopPropagation();this.veGesture={id:e.pointerId,kind:'pan',start:[e.clientX,e.clientY],offset:[...this.veOffset]};view.setPointerCapture(e.pointerId);view.focus({preventScroll:true});return;
   }
   const bounds=plane.getBoundingClientRect(), inImage=e.clientX>=bounds.left&&e.clientX<=bounds.right&&e.clientY>=bounds.top&&e.clientY<=bounds.bottom;
   if(mode==='music'&&inImage){e.preventDefault();e.stopPropagation();this.veSetPlayer(point);return;}
   if(['place','ends','relocate'].includes(mode)&&inImage){e.preventDefault();e.stopPropagation();if(mode==='place')this.vePlace(this.veChosen,point);else if(this.veSelected()){if(mode==='ends')this.veMarkEnds(this.veSelected(),point);else this.veRelocate(this.veSelected(),point);}return;}
   if(mode||!n||this.mode!=='marker')return;
   const row=this.veList().find(x=>x.key===n.dataset.row);if(!row)return;
   e.preventDefault();e.stopPropagation();this.veChoose(row,false);n.focus({preventScroll:true});const what=n.dataset.what;
   const coords=what==='control'?this.veControl(row):what==='effect'?this.veEffect(row):genieShutterEnds(row.item)[what==='a'?0:1];
   this.veGesture={kind:'handle',id:e.pointerId,row,what,draft:structuredClone(this.draft),point,coords,dimensions:[bounds.width,bounds.height],start:[e.clientX,e.clientY]};view.setPointerCapture(e.pointerId);
  },true);
  view.addEventListener('pointermove',e=>{
   if(this.veLive&&press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)press.moved=true;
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
  view.addEventListener('pointerup',e=>finish(e,false));view.addEventListener('pointercancel',e=>{press=null;finish(e,true);});view.addEventListener('lostpointercapture',e=>finish(e,true));
  view.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';});
  view.addEventListener('drop',e=>{e.preventDefault();if(this.veLive)return;const id=e.dataTransfer.getData('application/x-genie-entity');const r=plane.getBoundingClientRect();if(id&&veBound(this,id)&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)this.vePlace(id,this.veClient(e,plane));});
 },
 veDraw(){
  const root=this.shadowRoot,t=this.t,c=VE_COPY[this.lang],checks=VE_CHECK[this.lang],d=this.draft,f=this.floor,r=this.room;
  this._editorPreview?.dispose();this._editorPreview=null;this.veResize?.disconnect();
  if(!this.veSnapshot){this.veSnapshot=structuredClone(d);this.veSaved=structuredClone(d);}
  const openShutters=new Set([...root.querySelectorAll('[data-edit-shutter][open]')].map(x=>x.dataset.editShutter));
  const openSections=new Set([...root.querySelectorAll('.ve-settings-group[open]')].map(x=>x.id));
  if(!(this.veLive?this.veList():this.veVisibleRows()).some(x=>x.key===this.veSelection)){this.veSelection=null;this.veSheet=false;}
  const art=f&&d.assets[f.image], box=editDOM('section',{className:'edit visual-editor',dir:this.lang==='he'?'rtl':'ltr',lang:this.lang});
  box.toggleAttribute('data-live-test',this.veLive);
  const bar=editDOM('header',{className:'ve-bar'}), start=editDOM('div',{className:'ve-cluster ve-floortitle'}), tools=editDOM('div',{className:'ve-cluster ve-cluster-mid'}), end=editDOM('div',{className:'ve-cluster ve-cluster-end'}), history=editDOM('span',{className:'ve-cluster ve-history',dir:box.dir});
  const switchFloor=i=>{const focused=root.activeElement?.id;this.veLive=false;this.veLiveRow=null;this.veLiveEpoch++;this.floorIx=i;this.roomIx=0;this.points=[];this.mode='marker';this.veSelection=null;this.veSheet=false;this.veMode='';this.veEndpoints=[];this.veZoom=1;this.veOffset=[0,0];this.draw();if(focused)root.getElementById(focused)?.focus();};
  const floorSelector=this.choice(t.floor,d.scene.floors.map(x=>x.label),this.floorIx,switchFloor);floorSelector.querySelector('select').id='ve-floor';start.append(editDOM('h2',{},t.title),floorSelector);
  const addFloor=()=>{this.veDialog='';this.veSelection=null;this.veMode='';this.veZoom=1;this.veOffset=[0,0];this.addFloor();};
  const addRoom=()=>{this.veDialog='';this.veMode='';this.addRoom();if(this.room){this.veSelection=`room:${this.room.id}`;this.vePaint();this.veInspector();}};
  const choose=this.veTool('ve-add',c.add,'plus',()=>this.veOpen('add'),{disabled:!art||this.veLive});
  const pan=this.veTool('ve-pan',c.pan,'hand',()=>{this.veMode=this.veMode==='pan'?'':'pan';this.mode='marker';this.points=[];this.draw();root.getElementById('ve-pan')?.focus();},{iconOnly:true,pressed:this.veMode==='pan',disabled:!art||this.veLive});
  const sim=this.veTool('ve-sim',this.veSimulation?c.previewStop:c.preview,'eye',()=>{this.veSimulation=!this.veSimulation;this.draw();root.getElementById('ve-sim')?.focus();if(this.veSimulation)this.notice(c.simulation);},{pressed:this.veSimulation,disabled:!art||this.veLive});
  const settings=this.veTool('ve-settings-button',c.setting,'settings',()=>this.veOpen('settings'),{iconOnly:true,disabled:this.veLive});
  const inventory=this.veTool('ve-inventory',VE_INVENTORY[this.lang].title,'list',()=>this.veOpen('inventory'),{disabled:this.veLive});
  const liveTool=this.veTool('ve-live',this.veLive?checks.exit:checks.live,this.veLive?'close':'bolt',()=>this.veSetLive(!this.veLive),{pressed:this.veLive,disabled:!this.veLive&&(!art||this.saving||this.mode!=='marker'||!this.veSessionReady())});
  const unbound=this.veTool('ve-unassigned',checks.only,'filter',()=>{this.veUnassigned=!this.veUnassigned;this.draw();root.getElementById('ve-unassigned')?.focus();},{pressed:this.veUnassigned&&!this.veSimulation&&!this.veLive,disabled:!art||this.veLive||this.veSimulation});
  const fix=this.veTool('ve-fix-overlap',VE_FIX[this.lang].title,'overlap',()=>{this.veOpen('overlap');veShowOverlapFix(this,root.getElementById('ve-dialog-overlap'));},{disabled:!art||this.veLive||this.veSimulation||this.saving||this.mode!=='marker'});
  tools.append(choose,inventory,pan,sim,liveTool,unbound,fix,settings);
  history.append(this.veTool('ve-undo',c.undo,'undo',()=>this.veReplay(false),{iconOnly:true}),this.veTool('ve-redo',c.redo,'redo',()=>this.veReplay(true),{iconOnly:true}));
  end.append(history,this.veTool('save',c.save,'check',()=>this.save(),{disabled:this.saving||this.viewerBusy||this.veLive||!f}));bar.append(start,tools,end);box.append(bar);
  const feedback=editDOM('div',{className:'ve-feedback'});feedback.append(editDOM('p',{id:'messages',className:'messages',role:'status'}),editDOM('span',{className:'ve-simulation',hidden:!this.veSimulation},c.simulation),editDOM('span',{id:'draft-flag',className:'drawing-info'},this.dirty?t.draft:''));box.append(feedback);
  if(this.veLive){const warn=editDOM('div',{className:'ve-live-warning',role:'status'}), icon=editDOM('span',{'aria-hidden':'true'});icon.innerHTML=veGlyph('warning');warn.append(icon,editDOM('strong',{},checks.warning),editDOM('span',{id:'ve-live-state'},checks.how));box.append(warn);}
  box.append(editDOM('p',{className:'ve-filter-empty',id:'ve-filter-empty',hidden:true,role:'status'},checks.empty));
  const main=editDOM('div',{className:'ve-main'}),work=editDOM('section',{className:'ve-work'}),panel=editDOM('aside',{className:'ve-inspector'});
  const view=editDOM('div',{className:`ve-view${this.veMode==='pan'?' ve-pan':''}${['ends','place','relocate','music'].includes(this.veMode)||this.mode!=='marker'?' ve-draw':''}`,tabIndex:0});view.setAttribute('aria-label',t.canvas);work.append(view);
  const options=editDOM('div',{className:'record-options'}),roomOptions=editDOM('div',{className:'record-options'});
  main.append(work,panel);box.append(main);
  if(art){
   const plane=editDOM('div',{className:'ve-plane'}),img=editDOM('img',{src:art,alt:f.label,draggable:false});plane.append(img);view.append(plane);if(r&&!this.veLive)this.drawSurface(plane,f,r);this.veCanvas(view,plane,img);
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
   const place=this.veTool('ve-place',c.place,'plus',()=>{if(!this.veChosen||entity.selectedOptions[0]?.hidden){entity.focus();return;}this.veMode='place';this.veUnassigned=false;this.mode='marker';this.points=[];this.veDialog='';this.veSheet=false;this.draw();this.notice(c.placeHint);root.querySelector('.ve-view')?.focus();});
   const actions=editDOM('div',{className:'ve-chooser-actions'});actions.append(place,this.veTool('add-room',t.addRoom,'room',addRoom));picker.append(this.field(c.search,filter),this.field(c.device,entity),actions);
   // The Add control also becomes a native desktop drag source after an entity is selected.
   choose.draggable=!!this.veChosen;choose.addEventListener('dragstart',e=>{if(!this.veChosen){e.preventDefault();return;}e.dataTransfer.setData('application/x-genie-entity',this.veChosen);e.dataTransfer.effectAllowed='copy';});
   const panOrPlace=e=>{if(e.target!==view||e.key!=='Enter'||!['place','ends','relocate','music'].includes(this.veMode))return;e.preventDefault();const point=this.veCursor??[50,50];if(this.veMode==='music')this.veSetPlayer(point);else if(this.veMode==='place')this.vePlace(this.veChosen,point);else{const row=this.veSelected();if(row){if(this.veMode==='ends')this.veMarkEnds(row,point);else this.veRelocate(row,point);}}};view.addEventListener('keydown',panOrPlace);
   if(r){
    roomOptions.append(this.choice(t.room,f.rooms.map(x=>x.name),this.roomIx,i=>{this.roomIx=i;this.mode='marker';this.veMode='';this.veSelection=`room:${f.rooms[i].id}`;this.veDialog='';this.draw();}));
    roomOptions.append(this.button('remove-room',t.removeRoom,()=>this.removeRoom(),{className:'danger'}),this.entities(t.lamp,'lights',r.id,['light','switch'],0),this.entities(t.device,'devices',r.id,['climate','media_player','vacuum','camera','lock','sensor','binary_sensor','cover'],12));
    const row=editDOM('div',{className:'draw-tools'});for(const [mode,title] of [['polygon',t.area],['lightPolygon',t.light],['marker',t.marker]]){const b=this.button('mode-'+mode,title,()=>{this.veDialog='';this.veMode='';this.mode=mode;this.points=[];this.cursor=[r.x,r.y];this.draw();root.getElementById('draw')?.focus();});b.setAttribute('aria-pressed',this.mode===mode);row.append(b);}
    row.append(this.button('undo',t.undo,()=>{this.points.pop();this.updateSurface();}),this.button('apply',t.apply,()=>{if(this.applyShape()&&this.mode!=='marker'){this.mode='marker';const text=root.getElementById('messages')?.textContent;this.draw();if(text)this.notice(text);}}));
    const drawing=editDOM('div',{className:'ve-draw-tools'});drawing.append(row,editDOM('p',{id:'drawing-info',className:'drawing-info'}));if(this.mode!=='marker')drawing.append(editDOM('p',{className:'guide'},t.guide));(this.mode==='marker'?roomOptions:work).append(drawing);
   }
   options.prepend(this.button('ve-add-floor',t.addFloor,addFloor));options.append(this.entities(t.cover,'covers',f.id,['cover'],0),this.quickActions(f.id),this.shutterPanel(f));
  }
  const settingsPane=this.veDialogFrame('settings',c.setting);
  const part=(id,title,content)=>{const item=editDOM('details',{id,className:'ve-settings-group',open:openSections.has(id)});item.append(editDOM('summary',{},title),content);settingsPane.append(item);};
  part('ve-floor-settings',c.floorSettings,options);part('ve-room-settings',c.roomSettings,roomOptions);
  if(art&&f){
   const he=this.lang==='he', widget=editDOM('div',{className:'record-options'});
   const inputs=['X','Y'].map((axis,i)=>{
    const input=editDOM('input',{type:'number',min:'0',max:'100',step:'any',required:true,value:String(f.nowPlaying?.[i]??50)});
    widget.append(this.field(axis+' (%)',input));return input;
   });
   widget.prepend(editDOM('p',{},he?'הנגן מציג את הרמקולים שמסומנים בקומה זו. בחרו את מרכז הכרטיס.':'Uses the media markers on this floor. Choose the center of the player.'));
   widget.append(this.button('ve-player-pick',he?'מיקום הנגן בלחיצה':'Place player on map',()=>{
    this.mode='marker';this.veMode='music';this.veCursor=f.nowPlaying?.slice()??[50,50];this.veDialog='';this.veSheet=false;this.draw();this.notice(he?'לחצו במרכז המיקום הרצוי לנגן':'Tap the center of the player location');
    this.shadowRoot.querySelector('.ve-view')?.focus({preventScroll:true});
   }),this.button('ve-player-set',he?'החל מיקום נגן':'Apply player position',()=>{
    if(inputs.every(input=>input.reportValidity()))this.veSetPlayer(inputs.map(i=>i.valueAsNumber));
   }));
   if(f.nowPlaying)widget.append(this.button('ve-player-remove',he?'הסר נגן מהקומה':'Remove floor player',()=>this.veSetPlayer(null)));
   part('ve-player-settings',he?'נגן מוזיקה':'Now playing',widget);
  }
  const packages=editDOM('div');packages.append(this.packagePanel(),this.viewerPanel(),this.button('preview',c.layoutPreview,()=>{this.veDialog='';this.showPreview();},{disabled:!f}));part('ve-package-settings',c.packageSettings,packages);
  const overlapPane=this.veDialogFrame('overlap',VE_FIX[this.lang].title);overlapPane.append(editDOM('div',{className:'ve-fix-content'}));
  box.append(picker,settingsPane,this.veDialogFrame('inventory',VE_INVENTORY[this.lang].title),overlapPane);
  box.addEventListener('keydown',e=>{
   if(e.defaultPrevented)return;
   if(this.veLive){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();this.veSetLive(false);}return;}
   if(veTextTarget(e.target)||e.target.closest('dialog'))return;
   if(['Delete','Backspace'].includes(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&this.mode==='marker'&&!this.veMode&&this.veSelected()){e.preventDefault();if(!e.repeat)this.veRemove(this.veSelected());return;}
   if(!(e.ctrlKey||e.metaKey)||e.altKey)return;
   if(['z','y'].includes(e.key.toLowerCase())){e.preventDefault();this.veReplay(e.shiftKey||e.key.toLowerCase()==='y');}
  });
  root.replaceChildren(editDOM('style',{},EDIT_CSS+VIEW_CSS+PACKAGE_CSS+GENIE_EDITOR_CANVAS_CSS),box);this.updateSurface();this.vePaint();this.veInspector();this.veHistoryButtons();
  for(const el of root.querySelectorAll('[data-edit-shutter]'))el.open=openShutters.has(el.dataset.editShutter);
  if(this.veDialog==='add'||this.veDialog==='settings')root.getElementById(`ve-dialog-${this.veDialog}`)?.showModal();
 }
};
