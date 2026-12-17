const VE_FIX={
 en:{title:'Fix overlaps',loading:'Checking light areas…',desc:'Choose a pair and preview the fix before applying it.',pair:'Which areas?',current:'Current edge',proposed:'Proposed edge',anchor:'Keep unchanged',choice:'Choose a proposed edge',apply:'Apply to draft',cancel:'Cancel',done:'Light area updated in the draft. Undo restores the previous shape.',none:'No overlapping or nearly touching rectangular light areas found.',manual:'No safe one-edge adjustment for this pair. Edit the light area manually.',excluded:'Irregular or unreadable areas are left unchanged.',stale:'The floor changed. Reopen Fix overlaps to check again.',overlap:'Overlap',near:'Nearby edges',trim:'Trim',snap:'Snap',left:'left',right:'right',top:'top',bottom:'bottom',map:'Floor preview of the selected areas'},
 he:{title:'תיקון חפיפות',loading:'בודק את אזורי התאורה…',desc:'בחר זוג אזורי תאורה ובדוק את ההצעה לפני החלתה.',pair:'בחירת אזורים',current:'קצה קיים',proposed:'קצה מוצע',anchor:'אזור שלא ישתנה',choice:'בחירת קצה לתיקון',apply:'החל על הטיוטה',cancel:'ביטול',done:'אזור התאורה עודכן בטיוטה. ביטול פעולה יחזיר את הצורה הקודמת.',none:'לא נמצאו מלבני תאורה שחופפים או שקצותיהם כמעט נוגעים.',manual:'אין תיקון בטוח של קצה אחד לזוג הזה. אפשר לערוך את אזור התאורה ידנית.',excluded:'אזורים שאינם מלבניים או שלא ניתן לקרוא לא ישתנו.',stale:'הקומה השתנתה. פתח מחדש את תיקון החפיפות.',overlap:'חפיפה',near:'קצוות קרובים',trim:'קיצור',snap:'הצמדה',left:'שמאלי',right:'ימני',top:'עליון',bottom:'תחתון',map:'תצוגה מקדימה של האזורים בקומה'}
};
const VE_MASK_W=960,VE_MASK_H=640,VE_NEAR=2,VE_EPS=1e-7;
const veArea=([l,t,r,b])=>(r-l)*(b-t);
const veIntersects=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>VE_EPS&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>VE_EPS;
async function veMaskGeometry(src){
 if(!src)return null;
 try{
  const image=await genieDecodeMask(src);const w=image.naturalWidth,h=image.naturalHeight;
  if(!w||!h||w*h>12e6)return null;
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const rgba=ctx.getImageData(0,0,w,h).data;canvas.width=canvas.height=0;
  let l=w,r=0,t=h,b=0,seen=0,solid=0;
  for(let y=0,i=3;y<h;y++)for(let x=0;x<w;x++,i+=4)if(rgba[i]){l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);seen++;if(rgba[i]===255)solid++;}
  if(!seen)return null;
  // Accept the one-pixel antialias produced by the drawing canvas, not a spatial fade.
  let rectangular=seen===(r-l)*(b-t);
  if(rectangular&&solid<seen){
   rectangular=r-l>=3&&b-t>=3;
   for(let y=t+1;rectangular&&y<b-1;y++)for(let x=l+1;x<r-1;x++)if(rgba[(y*w+x)*4+3]!==255){rectangular=false;break;}
  }
  return {rect:[l/w*100,t/h*100,r/w*100,b/h*100],hard:rectangular};
 }catch{return null;}
}
function veFixDirections(a,b,overlap){
 const rules=[[0,2,'left'],[1,3,'top'],[2,0,'right'],[3,1,'bottom']];
 return rules.filter(([edge,other])=>{
  const axis=edge%2,span=Math.min(a[3-axis],b[3-axis])-Math.max(a[1-axis],b[1-axis]);
  if(span<=VE_EPS)return false;
  if(overlap)return true;
  return edge<2?a[edge]-b[other]>VE_EPS&&a[edge]-b[other]<=VE_NEAR:b[other]-a[edge]>VE_EPS&&b[other]-a[edge]<=VE_NEAR;
 });
}
function veFixOptions(keep,adjust,rows,overlap){
 if(!keep.hard||!adjust.hard||rows.some(r=>!r.rect))return [];
 const before=adjust.rect;
 return veFixDirections(before,keep.rect,overlap).flatMap(([edge,other,direction])=>{
  // Round outward from the fixed area, inward at unchanged edges: never leave a new overlap.
  const grid=[VE_MASK_W,VE_MASK_H,VE_MASK_W,VE_MASK_H];
  const px=before.map((v,i)=>(i<2?Math.ceil:Math.floor)(v/100*grid[i]+(i<2?-VE_EPS:VE_EPS)));
  px[edge]=(edge<2?Math.ceil:Math.floor)(keep.rect[other]/100*grid[edge]+(edge<2?-VE_EPS:VE_EPS));
  const rect=px.map((v,i)=>v/grid[i]*100);
  if(rect[2]-rect[0]<2||rect[3]-rect[1]<2||veArea(rect)<.60*veArea(before))return [];
  const contains=([l,t,r,b])=>adjust.room.x>=l&&adjust.room.x<=r&&adjust.room.y>=t&&adjust.room.y<=b;
  if((contains(before)&&!contains(rect))||veIntersects(rect,keep.rect))return [];
  if(rows.some(r=>r!==keep&&r!==adjust&&veIntersects(rect,r.rect)&&!veIntersects(before,r.rect)))return [];
  // Snapping can extend an edge; do not increase an existing crossing with a third area.
  if(!overlap&&rows.some(r=>r!==keep&&r!==adjust&&veIntersects(rect,r.rect)))return [];
  return [{rect,px,direction,delta:Math.abs(rect[edge]-before[edge])}];
 }).sort((a,b)=>a.delta-b.delta);
}
function veFixPairs(rows){
 const known=rows.filter(r=>r.rect),pairs=[];
 for(let i=0;i<known.length;i++)for(let j=i+1;j<known.length;j++){
  const a=known[i],b=known[j],overlap=veIntersects(a.rect,b.rect);
  if(!overlap&&!(a.hard&&b.hard&&(veFixDirections(a.rect,b.rect,false).length||veFixDirections(b.rect,a.rect,false).length)))continue;
  // For an irregular mask a bounding-box crossing is not proof of an overlap.
  if(!a.hard||!b.hard)continue;
  pairs.push({a,b,overlap});
 }
 return pairs.sort((a,b)=>Number(b.overlap)-Number(a.overlap));
}
function veFixAsset(px){const c=document.createElement('canvas');c.width=VE_MASK_W;c.height=VE_MASK_H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(px[0],px[1],px[2]-px[0],px[3]-px[1]);return c.toDataURL('image/png');}
function veFixOutline(rect){const [l,t,r,b]=rect;return [[l,t],[r,t],[r,b],[l,b]];}
async function veShowOverlapFix(editor,dialog){
 const f=editor.floor,d=editor.draft,text=VE_FIX[editor.lang],area=dialog.querySelector('.ve-fix-content');if(!f||!area)return;
 area.replaceChildren(editDOM('p',{role:'status'},text.loading));
 const art=d.assets[f.image],rooms=[...f.rooms],rows=[];
 for(const room of rooms){
  if(editor.veKind({group:'room',item:room})!=='light'||!d.assets[room.maskAsset])continue;
  const src=d.assets[room.maskAsset],geometry=await veMaskGeometry(src);
  if(!dialog.isConnected||!dialog.open)return;
  rows.push({room,src,...geometry});
 }
 const pairs=veFixPairs(rows),first=editor.veSelected()?.item;
 const pairIx=Math.max(0,pairs.findIndex(p=>p.a.room===first||p.b.room===first));
 area.replaceChildren(editDOM('p',{className:'ve-fix-desc'},pairs.length?text.desc:text.none));
 if(rows.some(r=>!r.rect||!r.hard))area.append(editDOM('p',{className:'ve-fix-note'},text.excluded));
 if(!pairs.length){area.append(editor.button('ve-fix-cancel',text.cancel,()=>dialog.close()));return;}
 const name=row=>editor.veName({group:'room',item:row.room});
 const fixedOptions=editDOM('div',{className:'ve-fix-choices'}),compare=editDOM('div',{className:'ve-fix-map'}),img=editDOM('img',{src:art,alt:'',draggable:false});
 img.addEventListener('load',()=>compare.style.setProperty('--ve-fix-ratio',img.naturalWidth/img.naturalHeight));
 const svg=editSVG('svg',{viewBox:'0 0 100 100',preserveAspectRatio:'none',role:'img','aria-label':text.map});compare.append(img,svg);
 const legend=editDOM('div',{className:'ve-fix-legend'});for(const k of ['anchor','current','proposed']){const item=editDOM('span',{},text[k]);item.dataset.role=k;legend.append(item);}
 const switches=editDOM('div',{className:'ve-fix-controls'});const pairsField=editor.choice(text.pair,pairs.map(({a,b,overlap})=>`${name(a)} + ${name(b)} · ${overlap?text.overlap:text.near}`),pairIx,i=>{active=i;reverse=pairs[i].b.room===first;draw();});pairsField.querySelector('select').id='ve-fix-pair';switches.append(pairsField,fixedOptions);area.append(switches,compare,legend);
 let active=pairIx,reverse=pairs[pairIx].b.room===first,selected=null;
 const controls=editDOM('div',{className:'ve-fix-actions'}),apply=editor.button('ve-fix-apply',text.apply,()=>{
  if(!selected||editor.veLive||editor.veSimulation||editor.saving||editor.draft!==d||editor.floor!==f||d.assets[f.image]!==art||rooms.length!==f.rooms.length||rows.some(r=>!f.rooms.includes(r.room)||d.assets[r.room.maskAsset]!==r.src)){editor.notice(text.stale);return;}
  const {rect,px}=selected,adjust=reverse?pairs[active].a:pairs[active].b,room=adjust.room;let key=room.maskAsset;
  if(d.scene.floors.some(g=>g.image===key||g.rooms.some(r=>r!==room&&r.maskAsset===key))){let i=1;while(d.assets[`mask-fix-${i}`])i++;key=`mask-fix-${i}`;}
  d.assets[key]=veFixAsset(px);room.maskAsset=key;room.lightPolygon=veFixOutline(rect);
  dialog.close();editor.veDialog='';editor.change();editor.draw();editor.notice(text.done);editor.shadowRoot.getElementById('ve-fix-overlap')?.focus();
 },{disabled:true});
 controls.append(editor.button('ve-fix-cancel',text.cancel,()=>dialog.close()),apply);area.append(controls);
 function box(row,key){const [l,t,r,b]=row;return editSVG('rect',{x:l,y:t,width:r-l,height:b-t,'data-role':key,'vector-effect':'non-scaling-stroke'});}
 function draw(){
  const pair=pairs[active],keep=reverse?pair.b:pair.a,adjust=reverse?pair.a:pair.b,options=veFixOptions(keep,adjust,rows,pair.overlap);
  const anchor=editor.choice(text.anchor,[name(pair.a),name(pair.b)],Number(reverse),i=>{reverse=!!i;draw();dialog.querySelector('#ve-fix-anchor')?.focus();});anchor.querySelector('select').id='ve-fix-anchor';
  selected=options.length===1?options[0]:null;fixedOptions.replaceChildren(anchor);
  if(options.length>1){const choose=editor.choice(text.choice,[text.choice,...options.map(o=>`${pair.overlap?text.trim:text.snap} · ${text[o.direction]}`)],0,i=>{selected=options[i-1]??null;paint();});choose.querySelector('select').id='ve-fix-choice';fixedOptions.append(choose);}
  if(!options.length)fixedOptions.append(editDOM('p',{className:'ve-fix-note',role:'status'},text.manual));
  function paint(){svg.replaceChildren(box(keep.rect,'anchor'),box(adjust.rect,'current'));if(selected)svg.append(box(selected.rect,'proposed'));apply.disabled=!selected;}
  paint();
 }
 draw();
}
