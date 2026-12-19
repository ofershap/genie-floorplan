const GENIE_PLACE_ICONS=['light','shade','fan','switch','climate','media','sensor','lock','camera','vacuum','scene','device'];
const GENIE_PLACE_KINDS=['auto','light','fan','switch','device'];
const GENIE_PLACE_DOMAINS=['light','switch','fan','climate','media_player','vacuum','lock','camera','sensor','binary_sensor','scene'];
const genieKind=(kind,domain)=>kind!=='auto'&&GENIE_PLACE_KINDS.includes(kind)?kind:domain==='light'?'light':domain==='fan'?'fan':domain==='switch'?'switch':'device';
const genieDefaultIcon=domain=>({cover:'shade',media_player:'media',binary_sensor:'sensor'}[domain]??(GENIE_PLACE_ICONS.includes(domain)?domain:'device'));
const genieShutterControl=s=>s.control??[s.x+s.width/2,s.y+s.height/2];
const genieShutterEnds=s=>s.endpoints??(s.width>=s.height?[[s.x,s.y+s.height/2],[s.x+s.width,s.y+s.height/2]]:[[s.x+s.width/2,s.y],[s.x+s.width/2,s.y+s.height]]);
// The scene parser never fetches assets. A host supplies raster data in memory.
function parseScene(scene, assets) {
  const plain = o => o && typeof o === 'object' && !Array.isArray(o);
  const fail = () => { throw new Error('Invalid Genie Floorplan scene or raster asset'); };
  const key = n => typeof n === 'string' && /^[a-z][a-z0-9_-]{0,63}$/.test(n) && !['constructor','prototype'].includes(n);
  const label = n => typeof n === 'string' && n.trim().length > 0 && n.length <= 150;
  const pct = n => Number.isFinite(n) && n >= 0 && n <= 100;
  const pair=v=>Array.isArray(v)&&v.length===2&&v.every(pct);
  const raster = k => {
    const v = key(k) && Object.hasOwn(assets,k) && assets[k];
    if(typeof v !== 'string' || !/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v) || v.length > 8_500_000) fail();
    return v;
  };
  if(!plain(scene)||scene.version!==1||!plain(assets)||!Array.isArray(scene.floors)||scene.floors.length===0)fail();
  const floorIds=new Set(),roomIds=new Set(),shutterIds=new Set(), placementIds=new Set();
  const floors=scene.floors.map(f=>{
    if(!plain(f)||!key(f.id)||floorIds.has(f.id)||!label(f.label)||!label(f.short)||!Array.isArray(f.rooms)||f.rooms.length===0)fail();
    floorIds.add(f.id);
    if(f.labelEn!==undefined&&!label(f.labelEn))fail();
    const rawShutters=Object.hasOwn(f,'shutters')?f.shutters:[];
    if(!Array.isArray(rawShutters)||rawShutters.length>24)fail();
    const shutters=rawShutters.map(s=>{
      if(!plain(s)||!key(s.id)||shutterIds.has(s.id)||!label(s.name)||(s.nameEn!==undefined&&!label(s.nameEn))
         ||![s.x,s.y,s.width,s.height].every(pct)||Math.min(s.width,s.height)<1||s.x+s.width>100.000000001||s.y+s.height>100.000000001)fail();
      if(s.endpoints!==undefined&&(!Array.isArray(s.endpoints)||s.endpoints.length!==2||!s.endpoints.every(pair)||s.endpoints[0].every((v,i)=>v===s.endpoints[1][i]))||s.control!==undefined&&!pair(s.control)||s.icon!==undefined&&!GENIE_PLACE_ICONS.includes(s.icon))fail();
      shutterIds.add(s.id);
      return {id:s.id,name:s.name,nameEn:s.nameEn,x:s.x,y:s.y,width:s.width,height:s.height,endpoints:s.endpoints,control:s.control,icon:s.icon};
    });
    if(f.sourceSize!==undefined&&(!Array.isArray(f.sourceSize)||f.sourceSize.length!==2||!f.sourceSize.every(n=>Number.isInteger(n)&&n>0&&n<=8192)||f.sourceSize[0]*f.sourceSize[1]>32_000_000))fail();
    const all=f.placements??[];if(!Array.isArray(all)||all.length>128)fail();
    const placements=all.map(p=>{if(!plain(p)||!key(p.id)||placementIds.has(p.id)||!label(p.name)||!pct(p.x)||!pct(p.y)||!pair(p.effect)||!GENIE_PLACE_KINDS.includes(p.kind)||!GENIE_PLACE_ICONS.includes(p.icon))fail();placementIds.add(p.id);return {id:p.id,name:p.name,x:p.x,y:p.y,effect:p.effect,kind:p.kind,icon:p.icon};});
    if(f.nowPlaying!==undefined&&!pair(f.nowPlaying))fail();
    return {shutters,placements,...(f.nowPlaying?{nowPlaying:f.nowPlaying}:{}),sourceSize:f.sourceSize,id:f.id,label:f.label,short:f.short,labelEn:f.labelEn,src:raster(f.image),rooms:f.rooms.map(r=>{
      if(!plain(r)||!key(r.id)||roomIds.has(r.id)||!label(r.name)||!pct(r.x)||!pct(r.y))fail();
      roomIds.add(r.id);
      if(r.nameEn!==undefined&&!label(r.nameEn))fail();
      if(r.icon!==undefined&&!GENIE_PLACE_ICONS.includes(r.icon)||r.kind!==undefined&&!GENIE_PLACE_KINDS.includes(r.kind))fail();
      const clean={icon:r.icon,kind:r.kind,id:r.id,name:r.name,nameEn:r.nameEn,x:r.x,y:r.y,mask:raster(r.maskAsset),demoOn:r.demoOn===true};
      for(const k of ['fx','fy','fx2','fy2','rx','ry','rx2','ry2']) if(r[k]!==undefined){if(!pct(r[k]))fail();clean[k]=r[k];}
      if(r.led!==undefined){if(typeof r.led!=='string'||r.led.length>400||!/^M [\d.,]+(?: L [\d.,]+)+$/.test(r.led))fail();clean.led=r.led;}
      return clean;
    })};
  });
  if(scene.coverFloor!=null&&!floorIds.has(scene.coverFloor))fail();
  return {floors,coverFloor:scene.coverFloor??null};
}

// Shared natural-light compositor for the Home Assistant card and editor preview.
function genieMask(id,asset){
  const n=document.createElement('span');n.className='gc-light';n.dataset.roomMask=id;
  n._genieMaskAsset=asset;n.style.setProperty('--gc-mask',`url(${asset})`);n.append(document.createElement('i'),document.createElement('i'));return n;
}
function geniePaintMask(n,state,rgb){
  n.dataset.lightState=state;
  const tint=state==='on'&&Array.isArray(rgb)&&rgb.length===3&&rgb.every(Number.isFinite);
  n.dataset.tint=tint?'on':'off';
  if(tint)n.style.setProperty('--gc-tint',`rgb(${rgb.map(x=>Math.max(0,Math.min(255,Math.round(x)))).join(' ')})`);
  else n.style.removeProperty('--gc-tint');
}
