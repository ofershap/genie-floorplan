// Fictional state for the offline wall-tablet demo. Uses the same reader as Home Assistant.
const demo=document.querySelector('genie-floorplan'), langButton=document.querySelector('#demo-language');
const lights={}, shutters={'demo-window':'cover.demo_window'}, placements={}, scenes={}, states={};
for(const f of fixture.scene.floors){
  for(const r of f.rooms){const id=`light.demo_${r.id}`;lights[r.id]=id;states[id]={state:r.demoOn?'on':'off',attributes:{brightness:170,supported_color_modes:['rgb']}};}
  const id=`scene.demo_${f.id}`;scenes[f.id]=[id];states[id]={state:'scening',attributes:{friendly_name:'Evening'}};
}
fixture.scene.floors[0].shutters=[{id:'demo-window',name:'תריס מערבי',nameEn:'West shade',x:55,y:19,width:11,height:5}];
scenes.main.push({entity:'script.demo_reading',name:'Reading lights',icon:'light'});
states['script.demo_reading']={state:'off',attributes:{friendly_name:'Reading lights'}};
states[shutters['demo-window']]={state:'open',attributes:{current_position:72,supported_features:15,friendly_name:'West shade'}};
let language=navigator.language.startsWith('he')?'he':'en';
const mock={states,user:{id:'offline-demo'},connection:{},connected:true,language,
 callWS:async m=>m.type==='genie_floorplan/run_script'?mock.callService('script','turn_on',{entity_id:m.entity_id}):({...fixture,bindings:{lights,shutters,placements,scenes}}),
 callService:async(domain,service,data)=>{
  const entry=states[data.entity_id];if(!entry)return;
  if(domain==='light'){entry.state=service==='toggle'?(entry.state==='on'?'off':'on'):'on';if(data.rgb_color)entry.attributes.rgb_color=data.rgb_color;if(data.brightness_pct)entry.attributes.brightness=Math.round(data.brightness_pct*2.55);}
  if(domain==='cover'&&service!=='stop_cover'){const p=data.position??(service==='open_cover'?100:0);entry.state=p?'open':'closed';entry.attributes.current_position=p;}
  if(domain==='script'&&data.entity_id==='script.demo_reading'){const f=fixture.scene.floors[0];for(const [i,r] of f.rooms.entries())states[lights[r.id]].state=i===0?'on':'off';}
  if(domain==='scene'){const f=fixture.scene.floors.find(f=>scenes[f.id][0]===data.entity_id);for(const [i,r] of f.rooms.entries())states[lights[r.id]].state=i%2===0?'on':'off';}
  demo.hass={...mock};
 }};
function start(){
  document.title=language==='he'?'Genie FloorWish | הדגמת מפת בית בתלת ממד עבור Home Assistant':'Genie FloorWish | Interactive 3D Floor Plan for Home Assistant';
  document.documentElement.lang=language;document.documentElement.dir=language==='he'?'rtl':'ltr';
  document.querySelector('#demo-notice').textContent=language==='he'?'בית דמיוני · אין חיבור למכשירים':'Fictional home · no live devices';langButton.textContent=language==='he'?'English':'עברית';
  for(const state of Object.values(states))if(state.state==='scening')state.attributes.friendly_name=language==='he'?'ערב':'Evening';
  scenes.main.find(s=>s.entity==='script.demo_reading').name=language==='he'?'קריאה':'Reading';
  mock.language=language;demo.setConfig({home:'wall-tablet-demo',language,home_name:language==='he'?'בית לדוגמה':'Demo home'});demo.hass={...mock};
}
langButton.addEventListener('click',()=>{language=language==='he'?'en':'he';start();});start();
