// The editor keeps private files in memory until an administrator presses Save.
const EDIT_TEXT={
 en:{title:'Edit floorplan',intro:'Build a floor from a picture, draw its rooms, and choose devices. Saved only on this Home Assistant.',loading:'Loading editor…',denied:'A Home Assistant administrator is required to edit this floorplan.',offline:'Home Assistant is disconnected.',failed:'The local editor could not load this home.',floor:'Floor',addFloor:'Add floor',floorName:'Floor name',upload:'Upload floor image',room:'Room',addRoom:'Add room',roomName:'Room name',area:'Draw room',light:'Draw light area',marker:'Move marker',undo:'Undo point',apply:'Apply shape',canvas:'Floor drawing surface',guide:'Click to add points, then apply the shape. On a keyboard, use the arrows and Enter. Drag the marker to move it.',entities:'Home Assistant entities',lamp:'Room light',cover:'Floor cover',device:'Room devices',scene:'Floor scenes',choose:'Choose an entity',add:'Add',remove:'Remove',removeFloor:'Remove floor',removeRoom:'Remove room',save:'Save locally',preview:'Preview',back:'Back to editing',nothing:'Add a floor image to start.',invalid:'Add an image and at least one drawn room on every floor.',tooLarge:'This draft is bigger than the 3.6 MB save limit. Use smaller floor images.',badImage:'Choose a PNG, JPEG or WebP image up to 8 MB.',badShape:'Draw at least three points around an area.',saved:'Saved to Home Assistant.',saving:'Saving…',conflict:'Another editor saved a newer version. Your draft is still here. Reload to see the saved version.',saveError:'Could not save. Your draft is still here.',draft:'Unsaved changes',shapeDone:'Shape applied.',imageDone:'Floor image loaded. Add or select a room.',previewNote:'Preview only. Controls here do not act on Home Assistant.',newFloor:'Floor ',newRoom:'Room ',sketch:'Drawing',point:'Point',building:'No image yet'},
 he:{title:'עריכת מפת הבית',intro:'העלה תמונת קומה, סמן חדרים ובחר מכשירים. השמירה היא ב־Home Assistant בלבד.',loading:'העורך נטען…',denied:'אפשר לערוך את המפה עם חשבון מנהל בלבד.',offline:'אין חיבור ל־Home Assistant.',failed:'לא ניתן לטעון את הבית מהאחסון המקומי.',floor:'קומה',addFloor:'הוסף קומה',floorName:'שם הקומה',upload:'העלה תמונת קומה',room:'חדר',addRoom:'הוסף חדר',roomName:'שם החדר',area:'סמן חדר',light:'סמן אזור תאורה',marker:'הזז סמן',undo:'בטל נקודה',apply:'שמור את הצורה',canvas:'משטח סימון הקומה',guide:'לחץ כדי להוסיף נקודות ואז שמור את הצורה. במקלדת השתמש בחצים וב־Enter. גרור את הסמן כדי להזיז אותו.',entities:'ישויות Home Assistant',lamp:'תאורת החדר',cover:'תריס בקומה',device:'מכשירים בחדר',scene:'תרחישים בקומה',choose:'בחר ישות',add:'הוסף',remove:'הסר',removeFloor:'הסר קומה',removeRoom:'הסר חדר',save:'שמור מקומית',preview:'תצוגה מקדימה',back:'חזור לעריכה',nothing:'העלה תמונת קומה כדי להתחיל.',invalid:'הוסף תמונה ולפחות חדר מסומן אחד בכל קומה.',tooLarge:'הטיוטה גדולה ממגבלת השמירה של 3.6 מ״ב. השתמש בתמונות קומה קטנות יותר.',badImage:'בחר תמונת PNG,‏ JPEG או WebP עד 8 מ״ב.',badShape:'סמן לפחות שלוש נקודות שמקיפות שטח.',saved:'השינויים נשמרו ב־Home Assistant.',saving:'השינויים נשמרים…',conflict:'העורך האחר שמר גרסה חדשה יותר. הטיוטה עדיין כאן. טען מחדש כדי לראות את הגרסה השמורה.',saveError:'לא ניתן לשמור. הטיוטה עדיין כאן.',draft:'שינויים לא שמורים',shapeDone:'הצורה נשמרה בטיוטה.',imageDone:'התמונה נטענה. הוסף או בחר חדר.',previewNote:'זו הדמיה בלבד. הבקרים אינם שולחים פעולות ל־Home Assistant.',newFloor:'קומה ',newRoom:'חדר ',sketch:'סימון',point:'נקודה',building:'עדיין אין תמונה'}
};
const PACKAGE_TEXT={
 en:{title:'Local JSON package',intro:'A package includes the floor images, masks and device mappings. Keep it private. It does not include viewer permissions.',import:'Choose JSON to import',export:'Download draft as JSON',replace:'Replace this draft?',replaceNote:'Nothing changes on Home Assistant until you save. The target map keeps its existing viewers.',newNote:'Nothing changes on Home Assistant until you save. A new map is admin-only.',apply:'Use this package',cancel:'Cancel',invalid:'This file is not a valid Genie Floorplan JSON package.',large:'The package exceeds 3.6 MB.',loaded:'Package loaded into the draft. Preview it and check the entity mappings before saving.',shutters:'Placed shutters',newShutter:'Shutter ',addShutter:'Add shutter',x:'Left (%)',y:'Top (%)',width:'Width (%)',height:'Height (%)',rectangle:'Keep the shutter rectangle inside the image.',name:'Shutter name',shutterEntity:'Cover entity',saveInvalid:'Home Assistant rejected this package. Run the local validator or check the images and mappings.'},
 he:{title:'חבילת JSON מקומית',intro:'החבילה כוללת תמונות קומות, מסכות ומיפוי מכשירים. שמור עליה כקובץ פרטי. היא לא כוללת הרשאות צפייה.',import:'בחר קובץ JSON לייבוא',export:'הורד את הטיוטה כקובץ JSON',replace:'להחליף את הטיוטה?',replaceNote:'השינויים יישמרו רק כשתלחץ על שמירה. הרשאות הצפייה במפת היעד יישארו כפי שהן.',newNote:'השינויים יישמרו רק כשתלחץ על שמירה. רק מנהלים יכולים לצפות במפה חדשה.',apply:'השתמש בחבילה',cancel:'בטל',invalid:'הקובץ אינו חבילת Genie Floorplan תקינה.',large:'גודל החבילה עולה על 3.6 מ״ב.',loaded:'החבילה נטענה לטיוטה. בדוק את התצוגה ואת מיפוי הישויות לפני השמירה.',shutters:'תריסים במפה',newShutter:'תריס ',addShutter:'הוסף תריס',x:'מרחק משמאל (%)',y:'מרחק מלמעלה (%)',width:'רוחב (%)',height:'גובה (%)',rectangle:'מקם את מלבן התריס בתוך גבולות התמונה.',name:'שם התריס',shutterEntity:'ישות התריס',saveInvalid:'החבילה לא עברה את הבדיקה ב־Home Assistant. הרץ את כלי האימות המקומי או בדוק את התמונות והמיפוי.'}
};
const QUICK_EDITOR_COPY={
 en:{title:'Scenes and scripts in the bottom bar',entity:'Scene or script',name:'Display name',icon:'Icon',auto:'Default',earlier:'Move earlier',later:'Move later',note:'The order below is the order in the bar. On a small screen, all actions remain available under the dots.',icons:['Light','Shade','Fan','Switch','Climate','Media','Sensor','Lock','Camera','Vacuum','Scene','Device','Script','Sun','Moon','Open shade','Closed shade']},
 he:{title:'סצנות ותסריטים בפס התחתון',entity:'סצנה או תסריט',name:'שם לתצוגה',icon:'אייקון',auto:'ברירת מחדל',earlier:'העבר מוקדם יותר',later:'העבר מאוחר יותר',note:'הסדר כאן הוא הסדר בפס. במסך קטן כל הפעולות זמינות דרך שלוש הנקודות בפס.',icons:['תאורה','תריס','מאוורר','מתג','מיזוג','מדיה','חיישן','מנעול','מצלמה','שואב','סצנה','מכשיר','תסריט','שמש','ירח','תריס פתוח','תריס סגור']},
};
const MAX_HOME_PACKAGE=3_600_000;
function localPackage(d){
 if(!isRecord(d)||Object.keys(d).sort().join(',')!=='assets,bindings,scene'||!isRecord(d.bindings))throw Error('package');
 parseScene(d.scene,d.assets);const rooms=new Set(), floors=new Set(), shutters=new Set(), placements=new Set(), assets=new Set();
 for(const f of d.scene.floors){floors.add(f.id);assets.add(f.image);for(const r of f.rooms){rooms.add(r.id);assets.add(r.maskAsset)}for(const s of f.shutters||[])shutters.add(s.id);for(const p of f.placements||[])placements.add(p.id)}
 if(Object.keys(d.assets).length!==assets.size||Object.values(d.assets).some(v=>typeof v!=='string'||v.length>8_500_000))throw Error('assets');
 const groups={lights:[rooms,['light','switch'],0],covers:[floors,['cover'],0],shutters:[shutters,['cover'],0],devices:[rooms,['cover','climate','media_player','vacuum','lock','camera','sensor','binary_sensor'],12],scenes:[floors,['scene','script'],8],placements:[placements,GENIE_PLACE_DOMAINS,0]};
 for(const [key,items] of Object.entries(d.bindings)){
  if(key==='cover'){if(entityDomain(items)!=='cover')throw Error('entity');continue}
  if(!Object.hasOwn(groups,key)||!isRecord(items))throw Error('bindings');
  const [locations,domains,limit]=groups[key];
  for(const [location,value] of Object.entries(items)){
   if(key==='scenes'){
    if(!locations.has(location)||!Array.isArray(value)||value.length>limit)throw Error('shortcuts');
    const ids=value.map(entry=>{
     if(typeof entry!=='string'&&(!isRecord(entry)||Object.keys(entry).some(k=>!['entity','name','icon'].includes(k))||
      ('name' in entry&&(typeof entry.name!=='string'||!entry.name.trim()||entry.name.length>100))||
      ('icon' in entry&&!GENIE_QUICK_ICONS.includes(entry.icon))))throw Error('shortcut details');
     const id=quickID(entry);if(!quickDomain(id))throw Error('shortcut entity');return id;
    });if(new Set(ids).size!==ids.length)throw Error('duplicate shortcut');continue;
   }
   if(!locations.has(location)||(!limit&&!domains.includes(entityDomain(value)))||
      (limit&&(!Array.isArray(value)||value.length>limit||new Set(value).size!==value.length||value.some(id=>!domains.includes(entityDomain(id))))))throw Error('entity');
  }
 }
 if(new Blob([JSON.stringify(d)]).size>MAX_HOME_PACKAGE)throw Error('size');return d;
}
const VIEW_TEXT={
 en:{title:'Who can view this map?',intro:'Administrators always have access. Select the Home Assistant users who may view this map. This does not change device permissions.',save:'Save viewers',saved:'Viewer permissions saved.',failed:'Could not save viewer permissions.',unavailable:'One or more users are no longer available. Reload and try again.',empty:'No active non-admin users to select.',newHome:'Save the map first to choose its viewers.',stale:'Unavailable accounts will be removed when you save.',selected:'Selected viewers'},
 he:{title:'מי יכול לצפות במפה הזאת?',intro:'למנהלי המערכת יש תמיד גישה. בחר את משתמשי Home Assistant שיכולים לצפות במפה הזאת. הבחירה לא משנה את ההרשאות למכשירים.',save:'שמור הרשאות צפייה',saved:'הרשאות הצפייה נשמרו.',failed:'לא ניתן לשמור את הרשאות הצפייה.',unavailable:'אחד המשתמשים או יותר אינם זמינים. טען מחדש ונסה שוב.',empty:'אין משתמשים פעילים שאינם מנהלים לבחירה.',newHome:'שמור את המפה לפני בחירת הצופים.',stale:'חשבונות שאינם זמינים יוסרו בשמירה.',selected:'צופים שנבחרו'}
};
const EDIT_CSS=`:host{display:block;color:#f4f8fa;font:15px/1.5 system-ui,Arial,sans-serif}.edit{background:#142227;border:1px solid #425c66;border-radius:16px;padding:clamp(10px,2vw,23px)}.edit,.edit *{box-sizing:border-box}.edit h2,.edit h3,.edit p{margin:0}.edit h2{font-size:26px}.intro,.guide,.messages{color:#bed1d7;font-size:13px}.tools,.actions-edit,.draw-tools,.binding-row{display:flex;flex-wrap:wrap;align-items:end;gap:7px}.edit label{display:grid;gap:3px;min-width:0;font-size:13px}.edit:not(.preview-mode) input,.edit:not(.preview-mode) select,.edit:not(.preview-mode) button,.edit-back{font:inherit;color:inherit;background:#223942;border:1px solid #7395a0;border-radius:8px;min-height:44px;padding:6px 9px;max-width:100%}.edit input[type=file]{font-size:12px;width:100%}.edit:not(.preview-mode) button,.edit-back{font-weight:680;cursor:pointer}.edit :focus-visible{outline:2px solid #9ceffc;outline-offset:2px}.edit:not(.preview-mode) button:disabled{opacity:.48;cursor:default}.edit:not(.preview-mode) [aria-pressed=true],.edit .save{background:#a9e8e6;color:#172c33}.edit-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,32%);gap:14px;margin-block:12px}.work,.options{background:#1c2e34;padding:10px;border-radius:12px;min-width:0}.workspace-img{position:relative;aspect-ratio:1.5;background:#101b1e;border:1px solid #5a7681;border-radius:8px;overflow:hidden;display:grid;place-items:center;margin-block:8px;direction:ltr}.workspace-img img,.workspace-img svg{position:absolute;inset:0;width:100%;height:100%}.workspace-img svg{touch-action:none;cursor:crosshair}.edit :dir(rtl) .workspace-img{direction:ltr}.guide{padding-top:6px}@media(min-width:741px) and (orientation:landscape){.workspace-img{width:min(100%,calc(clamp(250px,100dvh - 378px,520px) * 1.5));margin-inline:auto}.options input[type=text],.options select{width:100%;min-width:0}}.options{display:grid;gap:8px;align-content:start}.binding-row label{flex:1 1 130px}.binding-items{display:flex;flex-wrap:wrap;gap:5px}.binding-items button{font-size:12px;overflow-wrap:anywhere}.meta{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center}.actions-edit{margin-top:4px}.edit .upload-control{position:relative;display:inline-flex;justify-content:center;align-items:center;width:auto;min-height:44px;padding:0 9px;background:#223942;border:1px solid #7395a0;border-radius:8px;font-weight:660;cursor:pointer}.upload-control input[type=file]{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.upload-control:focus-within{outline:2px solid #9ceffc;outline-offset:2px}.work{align-self:start}.edit .danger{width:max-content;min-height:36px;font-size:12px;color:#f0cace}.edit-back{touch-action:manipulation}.actions-edit{margin-block:4px}.edit .preview-wrap .demo-only[hidden]{display:none}.messages{min-height:22px;margin-top:7px!important}.drawing-info{font-size:13px;color:#b5d6df}.preview-wrap{padding-top:8px}@media(max-width:740px){.edit-grid{grid-template-columns:minmax(0,1fr)}.edit input[type=text]{width:100%}.options{gap:6px}.options>*{min-width:0}.options :is(input,select){min-width:0;width:100%}}`;
const PACKAGE_CSS=`.package-panel,.package-confirm,.edit-shutters{border:1px solid #537480;border-radius:10px;padding:8px 10px;margin-block:8px}.package-panel h3,.edit-shutters h3{font-size:15px}.package-confirm{background:#233a44}.package-confirm button{margin-inline-end:7px;margin-top:5px}.edit-shutter{border-top:1px solid #537480;padding:3px;margin-top:5px}.edit-shutter{min-width:0}.edit-shutter summary{display:list-item;line-height:44px;cursor:pointer;font-weight:680}.shutter-coordinates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.shutter-coordinates input{width:100%;min-width:0;direction:ltr}#editor-shutter-boxes{pointer-events:none}`;
const VIEW_CSS=`.viewer-panel{margin-block:10px;border:1px solid #537480;border-radius:10px;padding:6px 10px;background:#172a30}.viewer-panel summary{cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:750}.viewer-panel summary:after{content:'+';font-size:20px}.viewer-panel[open] summary:after{content:'−'}.viewer-panel summary:focus-visible{outline:2px solid #9ceffc;outline-offset:2px}.viewer-options{max-height:14rem;overflow:auto;margin:8px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:4px 10px}.viewer-options label{display:flex;align-items:center;gap:8px;min-height:44px;overflow-wrap:anywhere}.edit:not(.preview-mode) .viewer-options input{width:18px;height:18px;min-height:0;flex:none;accent-color:#a9e8e6}.viewer-panel .viewer-count{color:#a9e8e6;font-weight:600;margin-inline-start:auto;font-size:13px;white-space:nowrap}.viewer-panel .viewer-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-block:6px}.viewer-panel .viewer-status{min-height:1.4em;color:#d4ebef;font-size:13px}`;
const editDOM=(tag,props={},text)=>{const n=document.createElement(tag);Object.assign(n,props);if(text!==undefined)n.textContent=text;return n};
const editSVG=(tag,attr)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attr))n.setAttribute(k,String(v));return n};
const blankDraft=()=>({scene:{version:1,floors:[]},assets:{},bindings:{lights:{},covers:{},devices:{},scenes:{},shutters:{},placements:{}}});
const pointClamp=n=>Math.max(0,Math.min(100,Math.round(n*10)/10));
function shapeArea(pts){return Math.abs(pts.reduce((sum,a,i)=>{const b=pts[(i+1)%pts.length];return sum+a[0]*b[1]-b[0]*a[1]},0));}
function maskFor(points){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();points.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*3,b*2));x.closePath();x.fill();return c.toDataURL('image/png')}
async function localRaster(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8_000_000)throw Error('format');
 const url=await new Promise((ok,bad)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>bad(Error('read'));reader.readAsDataURL(file);});
 {const img=new Image();await new Promise((ok,bad)=>{img.onload=ok;img.onerror=()=>bad(Error('decode'));img.src=url;});const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||Math.max(w,h)>8192||w*h>32_000_000)throw Error('dimensions');
  const scale=Math.min(1,1920/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  let image=c.toDataURL('image/webp',.89);if(!image.startsWith('data:image/webp'))image=c.toDataURL('image/png');return {image,size:[w,h]};
 }
}
class GenieFloorplanEditor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.seq=0;this.cursor=[50,50];this.points=[];this.floorIx=0;this.roomIx=0;this.mode='marker'}
 setConfig(c){if(!c||typeof c.home!=='string'||!GENIE_HOME_ID.test(c.home))throw Error('Set home to a local Genie Floorplan home ID');this.config={home:c.home,language:c.language};this.clear();this.connect()}
 connectedCallback(){this.connect()}
 disconnectedCallback(){this.clear()}
 set hass(h){const previous=this._hass;this._hass=h;this.connect();if(previous?.states!==h?.states){if((this.veSimulation||this.veLive)&&!this.veGesture)this.vePaint();this.veRefreshInventoryTest();}}
 get lang(){return (this.config?.language||this._hass?.language||'en').toLowerCase().startsWith('he')?'he':'en'}
 get t(){return EDIT_TEXT[this.lang]}
 get floor(){return this.draft?.scene.floors[this.floorIx]}
 get room(){return this.floor?.rooms[this.roomIx]}
 clear(){this.veReset();this.seq++;this.session=null;this.draft=null;this.revision=null;this.pendingPackage=null;this.importSequence=0;this.viewers=new Set();this.savedViewers=[];this.viewerChoices=[];this.viewerBusy=false;this.viewerOpen=false;this.viewerNotice='';this.dirty=false;this.saving=false;this.points=[];this.floorIx=0;this.roomIx=0;this.mode='marker';this._editorPreview?.dispose();this._editorPreview=null;this.shadowRoot.replaceChildren()}
 notice(text){const root=this.shadowRoot,s=root.getElementById('messages'),m=root.querySelector('dialog[open] .ve-modal-feedback');if(s){s.textContent=text;s.toggleAttribute('aria-hidden',!!m);}if(m)m.textContent=text;}
 status(text){const node=editDOM('div',{className:'edit',dir:this.lang==='he'?'rtl':'ltr',role:'status'},text);this.shadowRoot.replaceChildren(editDOM('style',{},EDIT_CSS),node)}
 connect(){
  if(!this.config||!this.isConnected)return;
  const h=this._hass,u=h?.user;if(!u?.id||h.connected===false||typeof h.callWS!=='function'){if(this.session)this.clear();this.status(h?.connected===false?this.t.offline:this.t.loading);return}
  if(u.is_admin!==true){if(this.session)this.clear();this.status(this.t.denied);return}
  if(this.session?.id===u.id&&this.session.connection===h.connection)return;
  this.clear();this.session={id:u.id,connection:h.connection};const n=this.seq,home=this.config.home;this.status(this.t.loading);
  Promise.resolve().then(()=>n===this.seq?h.callWS({type:'genie_floorplan/get_editable',home_id:home}):null).then(data=>{
   if(n!==this.seq)return;
   if(data?.home){parseScene(data.home.scene,data.home.assets);this.draft=structuredClone(data.home);for(const k of ['lights','covers','devices','scenes','shutters','placements'])this.draft.bindings[k]??={};}
   else this.draft=blankDraft();this.revision=data?.revision??null;
   this.viewerChoices=Array.isArray(data?.viewer_options)?data.viewer_options.filter(x=>typeof x?.id==='string'&&typeof x?.name==='string').sort((a,b)=>a.name.localeCompare(b.name,this.lang)||a.id.localeCompare(b.id)):[];
   this.savedViewers=Array.isArray(data?.viewer_ids)?[...data.viewer_ids]:[];
   const options=new Set(this.viewerChoices.map(x=>x.id));this.viewers=new Set(this.savedViewers.filter(id=>options.has(id)));this.draw();
  }).catch(e=>{if(n===this.seq)this.status(e?.code==='unauthorized'?this.t.denied:this.t.failed)});
 }
 change(){this.veRemember();this.dirty=true;const s=this.shadowRoot.getElementById('draft-flag');if(s)s.textContent=this.t.draft}
 nextId(prefix){const found=new Set(this.draft.scene.floors.flatMap(f=>[f.id,...f.rooms.map(r=>r.id),...(f.shutters||[]).map(s=>s.id),...(f.placements||[]).map(p=>p.id)]));let i=1;while(found.has(`${prefix}-${i}`))i++;return `${prefix}-${i}`}
 addFloor(){const id=this.nextId('floor'),name=this.t.newFloor+(this.draft.scene.floors.length+1);this.draft.scene.floors.push({id,label:name,short:name,image:'art-'+id,rooms:[]});this.floorIx=this.draft.scene.floors.length-1;this.roomIx=0;this.points=[];this.change();this.draw()}
 addRoom(){if(!this.floor||!this.draft.assets[this.floor.image])return;const id=this.nextId('room'),name=this.t.newRoom+(this.floor.rooms.length+1);this.floor.rooms.push({id,name,x:50,y:50,maskAsset:'mask-'+id,demoOn:true});this.roomIx=this.floor.rooms.length-1;this.mode='polygon';this.points=[];this.change();this.draw();this.shadowRoot.getElementById('draw')?.focus()}
 choice(label,items,index,fn){const s=editDOM('select');s.setAttribute('aria-label',label);for(const [i,name] of items.entries())s.append(editDOM('option',{value:String(i),selected:i===index},name));s.disabled=!items.length;s.addEventListener('change',()=>fn(+s.value));return this.field(label,s)}
 field(label,el){el.setAttribute('aria-label',label);const w=editDOM('label',{},label);w.append(el);return w}
 button(id,label,fn,extra={}){const e=editDOM('button',{id,type:'button',...extra},label);e.addEventListener('click',fn);return e}
 text(label,value,onchange){const e=editDOM('input',{type:'text',maxLength:150,value});e.addEventListener('change',()=>{const v=e.value.trim();if(v){onchange(v);this.change()}else e.value=value});return this.field(label,e)}
 entities(title,group,key,domains,listLimit){const t=this.t, row=editDOM('div',{className:'binding-row'}),sel=editDOM('select'),data=this.draft.bindings[group], selected=data[key],states=this._hass.states||{};
  sel.append(editDOM('option',{value:''},t.choose));const names=new Map();for(const id of Object.keys(states).filter(x=>domains.includes(entityDomain(x))).sort()){
   const name=states[id]?.attributes?.friendly_name||id;names.set(id,name);sel.append(editDOM('option',{value:id,selected:!listLimit&&id===selected},name===id?id:`${name} (${id})`));
  }
  if(!listLimit&&selected&&!names.has(selected))sel.append(editDOM('option',{value:selected,selected:true},selected));
  row.append(this.field(title,sel));
  if(listLimit){const list=Array.isArray(selected)?selected:[];row.append(this.button('add-'+group,t.add,()=>{if(sel.value&&!list.includes(sel.value)&&list.length<listLimit){data[key]=[...list,sel.value];this.change();this.draw()}}));const chips=editDOM('div',{className:'binding-items'});for(const id of list){const b=this.button('',`${names.get(id)??id} ×`,()=>{data[key]=list.filter(v=>v!==id);this.change();this.draw()});b.setAttribute('aria-label',`${t.remove} ${names.get(id)??id}`);chips.append(b)}const wrapper=editDOM('div');wrapper.append(row,chips);return wrapper}
  sel.addEventListener('change',()=>{if(sel.value)data[key]=sel.value;else delete data[key];this.change()});return row
 }
 quickActions(floor){
  const t=this.t,q=QUICK_EDITOR_COPY[this.lang], data=this.draft.bindings.scenes, list=Array.isArray(data[floor])?[...data[floor]]:[], states=this._hass.states||{};
  const selected=new Set(list.map(quickID)), friendly=id=>states[id]?.attributes?.friendly_name||id;
  const wrapper=editDOM('section',{className:'ve-quick-editor',id:'ve-quick-editor'});
  const heading=editDOM('h4',{},q.title), picker=editDOM('select',{id:'ve-quick-select',disabled:list.length>=8});
  picker.append(editDOM('option',{value:''},t.choose));
  for(const id of Object.keys(states).filter(id=>quickDomain(id)&&!selected.has(id)).sort((a,b)=>String(friendly(a)).localeCompare(friendly(b),this.lang)||a.localeCompare(b)))picker.append(editDOM('option',{value:id},`${friendly(id)} (${id})`));
  const update=(rows,focus)=>{if(rows.length)data[floor]=rows;else delete data[floor];this.change();if(focus){this.draw();this.shadowRoot.getElementById(focus)?.focus({preventScroll:true});}};
  const bar=editDOM('div',{className:'binding-row'});
  const add=this.button('add-scenes',t.add,()=>{if(quickDomain(picker.value)&&!selected.has(picker.value)&&list.length<8)update([...list,picker.value],`quick-name-${list.length}`);},{disabled:true});
  picker.addEventListener('change',()=>{add.disabled=!picker.value;});
  bar.append(this.field(q.entity,picker),add);wrapper.append(heading,editDOM('p',{className:'intro'},q.note),bar);
  if(!list.length)return wrapper;
  const ordered=editDOM('ol',{className:'ve-quick-list'});
  for(const [i,entry] of list.entries()){
   const id=quickID(entry),name=editDOM('input',{id:`quick-name-${i}`,type:'text',maxLength:100,value:entry?.name||'',placeholder:friendly(id),dir:'auto'});
   const ico=editDOM('select',{id:`quick-icon-${i}`});
   ico.append(editDOM('option',{value:''},q.auto));
   for(const [index,key] of GENIE_QUICK_ICONS.entries())ico.append(editDOM('option',{value:key,selected:entry?.icon===key},q.icons[index]));
   const edit=()=>{const options={entity:id};const nameValue=name.value.trim();if(nameValue)options.name=nameValue;if(ico.value)options.icon=ico.value;list[i]=Object.keys(options).length>1?options:id;update([...list]);};
   name.addEventListener('change',edit);ico.addEventListener('change',edit);
   const row=editDOM('li'), order=editDOM('div',{className:'ve-quick-order'}), eid=editDOM('bdi',{className:'ve-quick-id'},id);
   const reorder=(j,which)=>{if(j<0||j>=list.length)return;[list[i],list[j]]=[list[j],list[i]];const direction=which==='up'&&j===0?'down':which==='down'&&j===list.length-1?'up':which;update([...list],`quick-${direction}-${j}`);};
   const control=(which,glyph,label,fn,disabled=false)=>{const b=this.button(`quick-${which}-${i}`,glyph,fn,{disabled,title:label});b.setAttribute('aria-label',`${label}: ${friendly(id)}`);return b;};
   order.append(control('up','↑',q.earlier,()=>reorder(i-1,'up'),i===0),control('down','↓',q.later,()=>reorder(i+1,'down'),i===list.length-1),control('remove','×',t.remove,()=>update(list.filter((_,j)=>j!==i),list.length>1?`quick-name-${Math.min(i,list.length-2)}`:'ve-quick-select')));
   row.append(eid,this.field(q.name,name),this.field(q.icon,ico),order);ordered.append(row);
  }
  wrapper.append(ordered);return wrapper;
 }
 viewerDirty(){return this.viewers.size!==this.savedViewers.length||this.savedViewers.some(id=>!this.viewers.has(id))}
 viewerPanel(){
  const t=VIEW_TEXT[this.lang],details=editDOM('details',{id:'viewer-panel',className:'viewer-panel',open:this.viewerOpen});
  const summary=editDOM('summary',{},t.title),count=editDOM('span',{className:'viewer-count'});
  const showCount=()=>{count.textContent=`${t.selected}: ${this.viewers.size}`};showCount();summary.append(count);details.append(summary);
  details.addEventListener('toggle',()=>{if(details.isConnected)this.viewerOpen=details.open});
  details.append(editDOM('p',{className:'intro'},t.intro));
  if(!this.revision){details.append(editDOM('p',{className:'intro'},t.newHome));return details}
  const holders=editDOM('div',{className:'viewer-options'}),actions=editDOM('div',{className:'viewer-actions'});
  const save=this.button('save-viewers',t.save,()=>this.saveViewers(),{disabled:this.viewerBusy||this.saving||!this.viewerDirty()});
  const status=editDOM('p',{id:'viewer-status',className:'viewer-status',role:'status'},this.viewerNotice);actions.append(save,status);
  const names=new Map();for(const viewer of this.viewerChoices)names.set(viewer.name,(names.get(viewer.name)||0)+1);
  for(const viewer of this.viewerChoices){
   const label=names.get(viewer.name)>1?`${viewer.name} (${viewer.id.slice(0,8)})`:viewer.name;
   const input=editDOM('input',{type:'checkbox',checked:this.viewers.has(viewer.id),disabled:this.viewerBusy||this.saving});
   const item=editDOM('label');item.append(input,document.createTextNode(label));holders.append(item);
   input.addEventListener('change',()=>{if(input.checked)this.viewers.add(viewer.id);else this.viewers.delete(viewer.id);this.viewerNotice='';status.textContent='';showCount();save.disabled=!this.viewerDirty()});
  }
  if(this.viewerChoices.length)details.append(holders);else details.append(editDOM('p',{className:'intro'},t.empty));
  if(this.savedViewers.some(id=>!this.viewerChoices.some(viewer=>viewer.id===id)))details.append(editDOM('p',{className:'intro'},t.stale));
  details.append(actions);return details;
 }
 async saveViewers(){
  if(this.viewerBusy||this.saving||!this.revision||!this.viewerDirty()||!this.session||this._hass?.user?.is_admin!==true||this._hass.connected===false)return;
  const t=VIEW_TEXT[this.lang],n=this.seq,viewerIds=[...this.viewers];this.viewerOpen=true;this.viewerBusy=true;this.viewerNotice=this.t.saving;this.draw();
  try{
   const result=await this._hass.callWS({type:'genie_floorplan/save_viewers',home_id:this.config.home,revision:this.revision,viewer_ids:viewerIds});
   if(n!==this.seq)return;this.revision=result.revision;this.savedViewers=viewerIds;this.viewerNotice=t.saved;
  }catch(e){if(n===this.seq)this.viewerNotice=e?.code==='revision_conflict'?this.t.conflict:e?.code==='invalid_viewers'?t.unavailable:t.failed}
  finally{if(n===this.seq){this.viewerBusy=false;this.draw();this.shadowRoot.querySelector('#viewer-panel summary')?.focus()}}
 }
 get packageText(){return PACKAGE_TEXT[this.lang]}
 allowPackage(){return Boolean(this.draft&&this.session&&this._hass?.user?.is_admin===true&&this._hass.connected!==false&&!this.saving&&!this.viewerBusy)}
 async stagePackage(file){
  if(!file||!this.allowPackage())return;
  const n=this.seq,k=++this.importSequence,t=this.packageText;
  this.pendingPackage=null;
  if(file.size>MAX_HOME_PACKAGE){this.draw();this.notice(t.large);return}
  try{
   const draft=localPackage(JSON.parse((await file.text()).replace(/^\uFEFF/,'')));
   if(n!==this.seq||k!==this.importSequence||!this.allowPackage())return;
   this.pendingPackage=draft;this.draw();this.shadowRoot.getElementById('use-package')?.focus();
  }catch(e){if(n===this.seq&&k===this.importSequence){this.draw();this.notice(e.message==='size'?t.large:t.invalid)}}
 }
 acceptPackage(){
  if(!this.pendingPackage||!this.allowPackage())return;
  this.draft=this.pendingPackage;this.pendingPackage=null;
  for(const key of ['lights','covers','devices','scenes','shutters','placements'])this.draft.bindings[key]??={};
  this.floorIx=0;this.roomIx=0;this.cursor=[50,50];this.mode='marker';this.points=[];this.change();this.draw();this.notice(this.packageText.loaded);this.shadowRoot.getElementById('preview')?.focus();
 }
 exportPackage(){
  if(!this.allowPackage())return;
  try{
   const data=this.package(), url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
   const button=editDOM('a',{download:`genie-${this.config.home}.home.json`,href:url});
   this.shadowRoot.append(button);button.click();button.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(e){this.notice(e.message==='size'?this.packageText.large:this.packageText.invalid)}
 }
 packagePanel(){
  const t=this.packageText, header=editDOM('section',{className:'package-panel'}), row=editDOM('div',{className:'actions-edit'});
  const pick=editDOM('input',{id:'import-package',type:'file',accept:'.json,application/json',disabled:!this.allowPackage()});
  pick.addEventListener('change',()=>this.stagePackage(pick.files[0]));
  const label=this.field(t.import,pick);label.className='upload-control';
  row.append(label,this.button('export-package',t.export,()=>this.exportPackage(),{disabled:!this.draft.scene.floors.length||!this.allowPackage()}));
  header.append(editDOM('h3',{},t.title),editDOM('p',{className:'intro'},t.intro),row);
  if(this.pendingPackage){const confirm=editDOM('div',{className:'package-confirm'});confirm.append(editDOM('strong',{},t.replace),editDOM('p',{className:'intro'},this.revision?t.replaceNote:t.newNote),this.button('use-package',t.apply,()=>this.acceptPackage()),this.button('cancel-package',t.cancel,()=>{this.pendingPackage=null;this.importSequence++;this.draw();this.shadowRoot.getElementById('import-package')?.focus()}));header.append(confirm)}
  return header;
 }
 eraseUnusedAssets(){
  const used=new Set(this.draft.scene.floors.flatMap(f=>[f.image,...f.rooms.map(r=>r.maskAsset)]));
  for(const key of Object.keys(this.draft.assets))if(!used.has(key))delete this.draft.assets[key];
 }
 removeFloor(){
  const f=this.floor, d=this.draft;if(!f)return;
  for(const r of f.rooms){delete d.bindings.lights[r.id];delete d.bindings.devices[r.id]}
  for(const s of f.shutters||[])delete this.draft.bindings.shutters[s.id];
  for(const p of f.placements||[])delete d.bindings.placements[p.id];
  delete d.bindings.covers[f.id];delete d.bindings.scenes[f.id];
  if(d.scene.coverFloor===f.id){delete d.scene.coverFloor;delete d.bindings.cover}
  d.scene.floors.splice(this.floorIx,1);this.floorIx=Math.max(0,Math.min(this.floorIx,d.scene.floors.length-1));this.roomIx=0;this.points=[];this.mode='marker';this.eraseUnusedAssets();this.change();this.draw();
 }
 removeRoom(){
  const r=this.room;if(!r)return;delete this.draft.bindings.lights[r.id];delete this.draft.bindings.devices[r.id];
  this.floor.rooms.splice(this.roomIx,1);this.roomIx=Math.max(0,Math.min(this.roomIx,this.floor.rooms.length-1));this.points=[];this.mode='marker';this.eraseUnusedAssets();this.change();this.draw();
 }
 shutterPanel(f){
  const t=this.packageText,list=f.shutters||[],panel=editDOM('section',{className:'edit-shutters'});
  panel.append(editDOM('h3',{},t.shutters),this.button('add-shutter',t.addShutter,()=>{
   const shutters=f.shutters??=[];if(shutters.length>=24)return;
   const id=this.nextId('shutter'),i=shutters.length;
   shutters.push({id,name:t.newShutter+(i+1),x:10+(i%8)*10,y:8+Math.floor(i/8)*14,width:7,height:10});this.change();this.draw();const detail=this.shadowRoot.querySelector(`[data-edit-shutter="${id}"]`);if(detail){detail.open=true;detail.querySelector('summary')?.focus()}
  },{disabled:list.length>=24}));
  for(const s of list){
   const item=editDOM('details',{className:'edit-shutter'});item.dataset.editShutter=s.id;const summary=editDOM('summary',{},s.name);item.append(summary);
   item.append(this.text(t.name,s.name,v=>{s.name=v;delete s.nameEn;summary.textContent=v}));
   const coords=editDOM('div',{className:'shutter-coordinates'});
   for(const prop of ['x','y','width','height']){
    const input=editDOM('input',{type:'number',min:['x','y'].includes(prop)?'0':'1',max:'100',step:'0.1',value:String(s[prop])});
    input.addEventListener('change',()=>{const v=input.valueAsNumber, next={...s,[prop]:v};if(!Number.isFinite(v)||v<Number(input.min)||v>100||next.x+next.width>100.000000001||next.y+next.height>100.000000001){input.value=String(s[prop]);this.notice(t.rectangle);return}s[prop]=v;this.change();this.vePaint()});
    coords.append(this.field(t[prop],input));
   }
   item.append(coords,this.entities(t.shutterEntity,'shutters',s.id,['cover'],0),this.button('remove-'+s.id,this.t.remove,()=>{f.shutters=f.shutters.filter(x=>x.id!==s.id);delete this.draft.bindings.shutters[s.id];this.change();this.draw()},{className:'danger'}));panel.append(item);
  }
  return panel;
 }
 drawShutterBoxes(){
  const layer=this.shadowRoot.getElementById('editor-shutter-boxes');if(!layer)return;
  layer.replaceChildren(...(this.floor?.shutters||[]).map(s=>editSVG('rect',{x:s.x,y:s.y,width:s.width,height:s.height,fill:'#3cb7c86b',stroke:'#99f2fc','stroke-width':'.35'})));
 }
 draw(){this.veDraw()}
 drawSurface(map,f,r){const svg=editSVG('svg',{id:'draw',viewBox:'0 0 100 100',preserveAspectRatio:'none',tabindex:0,role:'group','aria-label':this.t.canvas});map.append(svg);
  let pointer=null;const p=e=>{const b=svg.getBoundingClientRect();return [pointClamp((e.clientX-b.left)*100/b.width),pointClamp((e.clientY-b.top)*100/b.height)]};
  const mark=([x,y])=>{const item=this.room;if(!item)return;const row={item,group:'room'};this.veSet(row,'control',[x,y]);this.cursor=[x,y];this.change();this.updateSurface();this.vePaint();};
  svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();svg.focus();const xy=p(e);if(this.mode!=='marker'){this.addPoint(xy);return}pointer=e.pointerId;svg.setPointerCapture(pointer);this.veGesture={kind:'legacy',id:e.pointerId,draft:structuredClone(this.draft)};mark(xy)});
  svg.addEventListener('pointermove',e=>{if(pointer===e.pointerId&&this.mode==='marker')mark(p(e))});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,e=>{if(pointer!==e.pointerId)return;pointer=null;const gesture=this.veGesture;this.veGesture=null;if(type==='pointercancel'&&gesture?.draft){this.draft=gesture.draft;this.draw();return;}this.change();this.veInspector();});
  svg.addEventListener('keydown',e=>{const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(delta){e.preventDefault();const size=this.veImageSize()||[100,100];const next=this.cursor.map((n,i)=>this.mode==='marker'?vePct(n+delta[i]*(e.shiftKey?10:1)*100/size[i]):pointClamp(n+delta[i]*(e.shiftKey?5:1)));this.cursor=next;if(this.mode==='marker')mark(next);else this.updateSurface()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.mode==='marker')mark(this.cursor);else this.addPoint(this.cursor)}});
 }
 addPoint(xy){if(this.points.length>=100)return;this.cursor=xy;this.points.push(xy);this.updateSurface()}
 updateSurface(){const root=this.shadowRoot,el=root.getElementById('draw');if(!el||!this.room)return;
  const r=this.room,nodes=[],shape=(pts,fill,stroke,closed=true)=>editSVG(closed?'polygon':'polyline',{points:pts.map(x=>x.join(',')).join(' '),fill,stroke,'stroke-width':.6});
  for(const other of this.floor.rooms){if(this.mode==='polygon'&&other.polygon)nodes.push(shape(other.polygon,'#7aeaff27',other===r?'#7aeaff':'#7aeaff88'))}
  if(this.mode==='lightPolygon'&&r.lightPolygon)nodes.push(shape(r.lightPolygon,'#ffd37855','#ffd078'));
  if(this.points.length){nodes.push(shape(this.points,'none','#fff7d0',false));for(const [x,y] of this.points)nodes.push(editSVG('circle',{cx:x,cy:y,r:1.25,fill:'#fff7d0'}))}
  if(this.mode!=='marker')nodes.push(editSVG('circle',{cx:this.cursor[0],cy:this.cursor[1],r:1.3,fill:'none',stroke:'#fff','stroke-width':.5}));
  el.replaceChildren(...nodes);const info=root.getElementById('drawing-info');if(info)info.textContent=`${this.t.sketch}: ${this.points.length} · ${this.cursor.map(x=>x.toFixed(1)).join(', ')}`;
  const undo=root.getElementById('undo'),apply=root.getElementById('apply');if(undo)undo.disabled=!this.points.length;if(apply)apply.disabled=this.mode==='marker'||this.points.length<3;
 }
 applyShape(){if(this.mode==='marker'||this.points.length<3||shapeArea(this.points)<=.5){this.notice(this.t.badShape);return}const r=this.room;r[this.mode]=this.points.map(x=>[...x]);const pts=r.lightPolygon||r.polygon;this.draft.assets[r.maskAsset]=maskFor(pts);if(this.mode==='polygon'){const poly=r.polygon;r.x=pointClamp(poly.reduce((s,p)=>s+p[0],0)/poly.length);r.y=pointClamp(poly.reduce((s,p)=>s+p[1],0)/poly.length)}else{r.fx=pointClamp(pts.reduce((s,p)=>s+p[0],0)/pts.length);r.fy=pointClamp(pts.reduce((s,p)=>s+p[1],0)/pts.length);delete r.fx2;delete r.fy2;delete r.led}this.cursor=[r.x,r.y];this.points=[];this.change();this.updateSurface();this.vePaint();this.veInspector();this.notice(this.t.shapeDone);return true;}
 package(){return localPackage(structuredClone(this.draft))}
 showPreview(){let p;try{p=this.package()}catch(e){this.notice(e.message==='size'?this.t.tooLarge:this.t.invalid);return}const root=this.shadowRoot,h=editDOM('section',{className:'edit preview-mode',dir:this.lang==='he'?'rtl':'ltr'});h.append(this.button('back',this.t.back,()=>this.draw(),{className:'edit-back'}),editDOM('p',{className:'intro'},this.t.previewNote));const content=editDOM('div',{className:'preview-wrap'});content.innerHTML=STYLES+MARKUP;h.append(content);root.replaceChildren(editDOM('style',{},EDIT_CSS),h);this._editorPreview=mountDashboard(root,{...p,markerBindings:p.bindings,language:this.lang,noticeByLanguage:{he:EDIT_TEXT.he.previewNote,en:EDIT_TEXT.en.previewNote},toolsVisible:false})}
 async save(){
  if(this.veLive||this.saving||this.viewerBusy||!this.session||this._hass?.user?.is_admin!==true||this._hass.connected===false)return;
  let p;try{p=this.package()}catch(e){this.notice(e.message==='size'?this.t.tooLarge:this.t.invalid);return}
  const root=this.shadowRoot,n=this.seq,button=root.getElementById('save');this.saving=true;button.disabled=true;this.notice(this.t.saving);
  try{
   const result=await this._hass.callWS({type:'genie_floorplan/save_home',home_id:this.config.home,revision:this.revision,home:p});
   if(n!==this.seq)return;this.revision=result.revision;this.veSaved=structuredClone(p);this.dirty=JSON.stringify(this.draft)!==JSON.stringify(p);this.saving=false;this.draw();this.notice(this.t.saved);
  }catch(e){if(n===this.seq)this.notice(e?.code==='revision_conflict'?this.t.conflict:e?.code==='home_not_saved'?this.packageText.saveInvalid:this.t.saveError)}
  finally{if(n===this.seq){this.saving=false;const b=root.getElementById('save');if(b)b.disabled=false}}
 }
}
Object.assign(GenieFloorplanEditor.prototype,visualEditorMethods);
if(!customElements.get('genie-floorplan-editor'))customElements.define('genie-floorplan-editor',GenieFloorplanEditor);
