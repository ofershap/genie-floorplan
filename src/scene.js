// The scene parser never fetches assets. A host supplies raster data in memory.
function parseScene(scene, assets) {
  const plain = o => o && typeof o === 'object' && !Array.isArray(o);
  const fail = () => { throw new Error('Invalid Genie Floorplan scene or raster asset'); };
  const key = n => typeof n === 'string' && /^[a-z][a-z0-9_-]{0,63}$/.test(n) && !['constructor','prototype'].includes(n);
  const label = n => typeof n === 'string' && n.trim().length > 0 && n.length <= 150;
  const pct = n => Number.isFinite(n) && n >= 0 && n <= 100;
  const raster = k => {
    const v = key(k) && Object.hasOwn(assets,k) && assets[k];
    if(typeof v !== 'string' || !/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v) || v.length > 8_500_000) fail();
    return v;
  };
  if(!plain(scene)||scene.version!==1||!plain(assets)||!Array.isArray(scene.floors)||scene.floors.length===0)fail();
  const floorIds=new Set(),roomIds=new Set(),shutterIds=new Set();
  const floors=scene.floors.map(f=>{
    if(!plain(f)||!key(f.id)||floorIds.has(f.id)||!label(f.label)||!label(f.short)||!Array.isArray(f.rooms)||f.rooms.length===0)fail();
    floorIds.add(f.id);
    if(f.labelEn!==undefined&&!label(f.labelEn))fail();
    const rawShutters=Object.hasOwn(f,'shutters')?f.shutters:[];
    if(!Array.isArray(rawShutters)||rawShutters.length>24)fail();
    const shutters=rawShutters.map(s=>{
      if(!plain(s)||!key(s.id)||shutterIds.has(s.id)||!label(s.name)||(s.nameEn!==undefined&&!label(s.nameEn))
         ||![s.x,s.y,s.width,s.height].every(pct)||Math.min(s.width,s.height)<1||s.x+s.width>100.000000001||s.y+s.height>100.000000001)fail();
      shutterIds.add(s.id);
      return {id:s.id,name:s.name,nameEn:s.nameEn,x:s.x,y:s.y,width:s.width,height:s.height};
    });
    return {shutters,id:f.id,label:f.label,short:f.short,labelEn:f.labelEn,src:raster(f.image),rooms:f.rooms.map(r=>{
      if(!plain(r)||!key(r.id)||roomIds.has(r.id)||!label(r.name)||!pct(r.x)||!pct(r.y))fail();
      roomIds.add(r.id);
      if(r.nameEn!==undefined&&!label(r.nameEn))fail();
      const clean={id:r.id,name:r.name,nameEn:r.nameEn,x:r.x,y:r.y,mask:raster(r.maskAsset),demoOn:r.demoOn===true};
      for(const k of ['fx','fy','fx2','fy2','rx','ry','rx2','ry2']) if(r[k]!==undefined){if(!pct(r[k]))fail();clean[k]=r[k];}
      if(r.led!==undefined){if(typeof r.led!=='string'||r.led.length>400||!/^M [\d.,]+(?: L [\d.,]+)+$/.test(r.led))fail();clean.led=r.led;}
      return clean;
    })};
  });
  if(scene.coverFloor!=null&&!floorIds.has(scene.coverFloor))fail();
  return {floors,coverFloor:scene.coverFloor??null};
}
