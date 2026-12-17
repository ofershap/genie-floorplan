// Keep the existing footprint of each local mask. In a crossing, shade only once
// and let a known lit region uncover the pixels it covers. Unknown is neutral.
// Keep the existing optional RGB tint separate.
const GENIE_DIM_LAYER=new WeakMap(), GENIE_SHADE_TIME=350, GENIE_SHADE_LIMIT=960;
const genieDecodeMask=src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;});
function genieReadMask(img,context,width,height){
 context.clearRect(0,0,width,height);context.drawImage(img,0,0,width,height);
 const rgba=context.getImageData(0,0,width,height).data;let l=width,r=0,t=height,b=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(rgba[(y*width+x)*4+3]){l=Math.min(x,l);r=Math.max(x+1,r);t=Math.min(y,t);b=Math.max(y+1,b);}
 const alpha=new Uint8Array(Math.max(0,r-l)*Math.max(0,b-t));
 for(let y=t,i=0;y<b;y++)for(let x=l;x<r;x++)alpha[i++]=rgba[(y*width+x)*4+3];
 return {l,r,t,b,alpha};
}
function genieShadeEase(x){ // CSS ease: cubic-bezier(.25,.1,.25,1)
 let lo=0,hi=1,t=x;
 for(let n=0;n<10;n++){const u=1-t,px=.75*u*t+t*t*t;if(px<x)lo=t;else hi=t;t=(lo+hi)/2;}
 const u=1-t;return .3*u*u*t+3*u*t*t+t*t*t;
}
function genieComposeShade(d){
 const w=d.output.width,dark=new Uint8Array(w*d.output.height),lit=d.lit;lit.fill(0);let hasDark=false,hasLit=false;
 for(const row of d.rows){
  const state=row.node.dataset.lightState;if(state!=='off'&&state!=='on')continue;
  const on=state==='on',target=on?lit:dark,{l,r,t,b,alpha}=row.mask;
  if(on)hasLit=true;else hasDark=true;
  for(let y=t,i=0;y<b;y++)for(let x=l,k=y*w+l;x<r;x++,k++,i++)if(alpha[i]>target[k])target[k]=alpha[i];
 }
 if(hasDark)for(let i=0;i<dark.length;i++)if(dark[i])dark[i]=Math.round(dark[i]*.5*(hasLit?1-lit[i]/255:1));
 return dark;
}
function genieShadeDraw(d,now){
 d.frame=0;if(!d.layer.isConnected||GENIE_DIM_LAYER.get(d.layer)!==d||!d.ready)return;
 const p=(now-d.start)/GENIE_SHADE_TIME,mix=d.from===null||p>=1?1:p<=0?0:genieShadeEase(p),rgba=d.output.data;
 let shaded=false;
 for(let i=0,k=3;i<d.to.length;i++,k+=4){
  const a=mix===1?d.to[i]:Math.round(d.from[i]+(d.to[i]-d.from[i])*mix);rgba[k]=a;if(a)shaded=true;
 }
 if(shaded||!d.canvas.hidden)d.ctx.putImageData(d.output,0,0);d.canvas.hidden=!shaded;
 if(mix<1)d.frame=requestAnimationFrame(t=>genieShadeDraw(d,t));else d.from=null;
}
function genieShadows(layer){
 const nodes=[...layer.children].filter(n=>n._genieMaskAsset);
 const previous=GENIE_DIM_LAYER.get(layer);
 if(!nodes.length){if(previous){cancelAnimationFrame(previous.frame);previous.canvas.remove();GENIE_DIM_LAYER.delete(layer);layer.removeAttribute('data-shadow-ready');}return;}
 if(previous&&nodes.length===previous.rows.length&&nodes.every((n,i)=>n===previous.rows[i].node&&n._genieMaskAsset===previous.rows[i].src)){
  if(!previous.ready)return;
  const states=nodes.map(n=>n.dataset.lightState).join(',');if(states===previous.states)return;
  previous.states=states;
  const to=genieComposeShade(previous);if(to.every((a,i)=>a===previous.to[i]))return;
  const now=performance.now(),instant=matchMedia('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(previous.frame);
  // Fade between resolved layers, not between room masks. A still-lit crossing
  // does not blink when its two lights swap states in one HA update.
  previous.from=instant?null:Uint8Array.from(to,(_,i)=>previous.output.data[i*4+3]);
  previous.to=to;previous.start=now;genieShadeDraw(previous,now);return;
 }
 if(previous){cancelAnimationFrame(previous.frame);previous.canvas.remove();}
 layer.removeAttribute('data-shadow-ready');
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),scratch=document.createElement('canvas'),read=scratch.getContext('2d',{willReadFrequently:true});
 if(!ctx||!read)return;
 canvas.dataset.genieDim='';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
 const rows=nodes.map(node=>({node,src:node._genieMaskAsset}));
 const d={layer,canvas,ctx,rows,ready:false,frame:0};GENIE_DIM_LAYER.set(layer,d);
 const build=async()=>{
  const masks=new Map();let width=0,height=0;
  for(const {src} of rows){
   if(masks.has(src))continue;
   // Decode one data URL at a time so large compressed imports do not all expand in memory.
   const image=await genieDecodeMask(src);
   if(GENIE_DIM_LAYER.get(layer)!==d||!layer.isConnected)return;
   if(!width){
    const scale=Math.max(1,480/Math.max(image.naturalWidth,image.naturalHeight));
    width=Math.min(GENIE_SHADE_LIMIT,Math.round(image.naturalWidth*scale));height=Math.min(GENIE_SHADE_LIMIT,Math.round(image.naturalHeight*scale));
    if(!width||!height)return;
    scratch.width=canvas.width=width;scratch.height=canvas.height=height;
   }
   masks.set(src,genieReadMask(image,read,width,height));
  }
  scratch.width=scratch.height=0;
  for(const row of rows)row.mask=masks.get(row.src);
  d.output=ctx.createImageData(width,height);d.lit=new Uint8Array(width*height);d.states=nodes.map(n=>n.dataset.lightState).join(',');
  d.from=null;d.to=genieComposeShade(d);d.start=0;d.ready=true;
  layer.prepend(canvas);layer.setAttribute('data-shadow-ready','');genieShadeDraw(d,performance.now());
 };
 build().catch(()=>{ /* Keep the existing CSS shade if Canvas or a mask cannot be read. */ });
}
