const STYLES="<style>\n:host{color-scheme:dark;--ink:#f8f5ea;--muted:#b7c3bc;--base:#13201f;--panel:#1b2b28;--edge:#40534d;--green:#b1d9bd;--warm:#ffe0a5}*{box-sizing:border-box}:host{min-height:100%;background:#101a19}.shell{margin:0;min-height:100dvh;font:15px/1.5 system-ui,Arial,sans-serif;color:var(--ink);background:radial-gradient(ellipse at 66% 29%,#243933,transparent 64%),linear-gradient(150deg,#15211f,#101918 79%)}button,input{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #d6ffd9;outline-offset:3px}button:disabled{cursor:default}a{color:inherit}.shell{max-width:1600px;margin:auto;padding:clamp(14px,2.1vw,34px) clamp(14px,2.9vw,47px) 20px}.header{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:16px}.brand{display:flex;align-items:center;gap:13px}.mark{width:48px;height:48px;display:grid;place-items:center;border:1px solid #718e80;border-radius:14px;color:#e0f8df;background:#2d4a3e;font-size:24px}.mark svg{width:24px;height:24px}.eyebrow{font-size:11px;letter-spacing:.045em;color:#c3dfc9;font-weight:700;margin:0}h1{font-size:clamp(24px,3vw,41px);letter-spacing:-.04em;line-height:1.06;margin:1px 0 0}.network{display:flex;align-items:center;gap:8px;background:#1c302b;border:1px solid #587166;border-radius:999px;padding:7px 10px;font-size:12px;color:#e3f8de;white-space:nowrap}.network i{width:7px;height:7px;border-radius:50%;background:#9ce3a8;box-shadow:0 0 8px #92e69b70}.workspace{display:grid;grid-template-columns:minmax(0,1fr) clamp(205px,22vw,295px);gap:14px;align-items:stretch}.stage{min-width:0;border:1px solid #385149;border-radius:23px;background:#172522;position:relative;overflow:hidden;isolation:isolate;display:flex;flex-direction:column}.stagehead{padding:15px 18px 6px;display:flex;gap:8px;justify-content:space-between;align-items:center}.stagehead strong{font-size:21px;line-height:1.2}.stagehead small{display:block;color:#bfd0c5;font-size:12px}.tabs{display:flex;gap:4px;background:#10201d;border:1px solid #3f5c53;border-radius:13px;padding:4px}.tabs button{min-width:44px;min-height:42px;border:0;border-radius:9px;background:transparent;font-size:13px;color:#c1d2cb;padding:0 9px}.tabs [aria-selected=true]{color:#152620;background:#ddf2df;font-weight:800}.map{width:100%;aspect-ratio:1.55;position:relative;overflow:hidden;background:#15201f;isolation:isolate;display:grid;place-items:center}.artbox{position:relative;width:100%;height:100%}.art{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}.overlay,.zonehits{position:absolute;inset:0;pointer-events:none}.lit{position:absolute;inset:0;mask-image:var(--mask);mask-repeat:no-repeat;mask-size:100% 100%;background:radial-gradient(ellipse at var(--x) var(--y),#141e2383 0%,#0c151ab8 66%);transition:background .28s;mix-blend-mode:multiply}.lit.on{background:radial-gradient(ellipse at var(--x) var(--y),var(--glow),transparent 42%);mix-blend-mode:screen}.lit.unknown{background:#192b34a0}.zone{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);pointer-events:auto;white-space:nowrap;display:flex;align-items:center;gap:5px;min-height:44px;padding:0 9px;border:1px solid #b3c3b77c;border-radius:999px;background:#162620f5;color:#fff;box-shadow:0 2px 12px #1019188c;font-size:clamp(10px,1.1vw,14px);font-weight:750}.zone .dot{display:grid;place-items:center;width:20px;height:20px;border-radius:100%;background:#334741;color:#e0eee9;font-size:12px;line-height:1}.zone.on .dot{background:#ffe4ae;color:#2a2014}.zone.unknown .dot{background:#38505c;color:#f1f8fc}.zone.active{outline:2px solid #b7e2bb;outline-offset:2px}.side{border:1px solid #40574e;border-radius:23px;background:linear-gradient(180deg,#233733,#1b2c28);padding:14px;min-width:0}.side h2{margin:2px 0 8px;font-size:20px}.count{font-size:12px;color:#cae2cd;margin:0 0 6px;font-weight:700}.rooms{display:grid;gap:4px}.row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px}.pick{border:0;border-radius:10px;padding:8px;background:transparent;text-align:start;min-height:44px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pick:hover,.pick[aria-current=true]{background:#354b41}.toggle{min-width:63px;min-height:44px;border:1px solid #6a8377;border-radius:11px;background:#192923;color:#d7e4dc;font-size:12px;font-weight:700}.toggle[aria-pressed=true]{color:#372711;background:#ffe1a9;border-color:#ffe1a9}.toggle:disabled{color:#c3d4d0;border-color:#526861;background:#253d38}.detail{margin-top:13px;padding-top:12px;border-top:1px solid #4c6358}.detail h3{font-size:15px;margin:0 0 6px}.detail p{font-size:12px;margin:0;color:#c4d9cf}.swatches{display:flex;gap:6px;margin-top:8px}.swatch{width:44px;height:44px;border-radius:10px;border:1px solid #9bb6a9;background:#19312b;display:grid;place-items:center}.swatch span{background:var(--s);width:18px;height:18px;border-radius:50%}.swatch[aria-pressed=true]{border-color:#e8f9e6;box-shadow:inset 0 0 0 2px #9cd7aa}.coverrow{display:flex;align-items:center;gap:7px}.coverrow input{width:100%;min-width:0;min-height:44px;accent-color:#d8f2d7;direction:ltr}.actions{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 3px 0;color:#b7c9be;font-size:12px}.actions p{margin:0}.quiet{border:1px solid #4d685f;background:#243b34;border-radius:10px;padding:4px 9px;white-space:nowrap;min-height:44px}.control-actions{display:flex;gap:6px}.ann{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}.noscript{padding:20px}\n@media(max-width:1000px){.workspace{grid-template-columns:minmax(0,1fr) 205px}.stagehead{padding:11px 12px 4px}.side{padding:11px}.zone{gap:3px;padding:0 6px}.zone .dot{width:17px;height:17px}}\n@media(max-width:730px){.workspace{grid-template-columns:1fr}.shell{padding:14px 10px}.side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:12px}.side header{grid-column:1/3}.detail{margin:0;border-top:0;border-inline-start:1px solid #4c6358;padding:0 10px}.map{aspect-ratio:1.5}.zone{font-size:11px;min-height:44px}.zone .dot{display:none}.brand{gap:8px}.mark{width:40px;height:40px}.header{gap:8px}.network{font-size:10px}.stagehead strong{font-size:17px}.tabs button{padding:0 6px}.actions{align-items:flex-start}.swatches{flex-wrap:wrap}}\n@media(max-width:420px){.side{grid-template-columns:1fr}.side header{grid-column:auto}.detail{border-inline-start:0;border-top:1px solid #4c6358;margin-top:10px;padding:10px 0 0}.tabs button{font-size:12px}.actions{display:block}.control-actions{margin-top:8px}.zone{padding:0 5px}}\n@media(min-width:1001px) and (orientation:landscape){.map{aspect-ratio:auto;height:min(63.5dvh,680px)}.artbox{height:100%;width:min(100%,calc(min(63.5dvh,680px) * 1.5))}.stage{justify-content:center}}\n@media(max-width:900px) and (orientation:portrait){.workspace{grid-template-columns:1fr}.stage{align-self:start}.side{display:grid;grid-template-columns:1fr 1fr;column-gap:18px}.side header{grid-column:1/3}.detail{margin:0;border-top:0;border-inline-start:1px solid #4c6358;padding:0 11px}.map{aspect-ratio:1.5}.zone{font-size:12px}}\n@media(max-width:420px){.side{grid-template-columns:1fr}.side header{grid-column:auto}.detail{border-inline-start:0;border-top:1px solid #4c6358;margin-top:10px;padding:10px 0 0}.zone{font-size:10px}.zone .dot{display:grid;width:12px;height:12px;font-size:8px}.zone{gap:3px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important}}\n\n:host{--ink:#faf7f1;--muted:#d3c9ce;--green:#d5efed;--edge:#686575}:host{background:#19171d}.shell{background:radial-gradient(ellipse at 51% 14%,#302936,#19171d 68%)}.shell{max-width:1530px;padding-top:14px}.header{margin-bottom:10px}.mark{background:#312c38;border-color:#73657b;color:#f5e8ff}.eyebrow{color:#dfd0e4}.network{background:#29242f;border-color:#746a7b;color:#f4edf8}.network i{background:#d0b8e9}.workspace{display:block}.stage{padding:0;background:#171c1e;border-color:#595260;border-radius:20px}.stagehead{padding:12px 16px;position:absolute;z-index:2;top:0;right:0;pointer-events:none;background:linear-gradient(270deg,#18171eea,#18171e00);border-radius:0 0 0 20px}.stagehead small{color:#e4dae9}.tabs{position:absolute;z-index:3;left:12px;top:12px;display:grid;direction:ltr;border-radius:17px;background:#201d28;border-color:#71677b;padding:5px;gap:5px}.tabs button{min-width:44px;height:44px;color:#f3e9f7}.tabs [aria-selected=true]{background:#d8edf3;color:#192331}.map{height:min(65dvh,705px);aspect-ratio:auto;background:#151d1e}.artbox{width:min(100%,calc(min(65dvh,705px) * 1.5));height:100%;mask-image:radial-gradient(ellipse 72% 82% at center,#000 62%,transparent 100%)}.zone{border:0;border-radius:100%;width:44px;height:44px;min-height:44px;padding:0;display:grid;place-items:center;background:transparent;box-shadow:none}.zone .dot{display:grid;width:31px;height:31px;border:1px solid #dccbe9;background:#282430;color:#fff;box-shadow:0 2px 7px #101019;transition:transform .13s}.zone.on .dot{border-color:#ffde9b;background:#ffe3a9;color:#312415}.zone.unknown .dot{border-color:#c9daed;background:#3c4858;color:#fff}.zone.active{outline:none}.zone.active .dot{outline:2px solid #e2f0ff;outline-offset:2px}.zone:hover .dot{transform:scale(1.09)}.zone:focus-visible{outline:3px solid #e2f0ff}.zone .name{position:absolute;top:40px;left:50%;transform:translateX(-50%);padding:1px 7px;border-radius:7px;background:#262230;color:#fff;font-size:11px;display:none;white-space:nowrap}.zone:is(.active,:hover,:focus-visible) .name{display:block}.zone svg{width:16px;height:16px}.zone.on svg path:first-child{fill:currentColor}.lit{background:#141923;opacity:.43;transition:opacity .22s}.lit.on{background:radial-gradient(ellipse 13% 21% at var(--fx) var(--fy),var(--glow) 0%,var(--halo) 35%,transparent 100%);opacity:var(--strength)}.lit.unknown{opacity:.69;background:#293c50}.side{margin-top:8px;border-radius:16px;background:#29242e;border-color:#696071;display:grid;grid-template-columns:180px 1fr;padding:10px 14px;gap:12px;align-items:center}.side header{grid-column:auto}.side h2{font-size:15px;margin:0}.count{color:#e4d5e9;margin:0}.detail{border:0;padding:0;margin:0;display:flex;align-items:center;gap:16px;flex-wrap:wrap}.detail h3{margin:0}.detail p{color:#e4d5e9}.detail .swatches{margin:0;gap:3px}.swatch,.toggle,.quiet{background:#312b39;border-color:#91849c;color:#f8edf8}.swatch[aria-pressed=true]{box-shadow:inset 0 0 0 2px #d9e8fe}.level{display:flex;align-items:center;gap:6px;font-size:12px}.level input,.coverrow input{min-height:44px;max-width:94px;accent-color:#ebddf4;direction:ltr}.rooms-drawer{grid-column:1/-1}.rooms-drawer summary{min-height:44px;padding-block:8px;cursor:pointer;color:#e5d5ed;font-size:13px}.rooms{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.pick:hover,.pick[aria-current=true]{background:#463952}.actions{color:#e0d4e3}.control-actions{flex-wrap:wrap}.fault{color:#f5e8fb;margin:0;grid-column:1/-1;font-size:13px}.fault:empty{display:none}.cover-control{display:flex;align-items:center;gap:6px}\n@media(max-width:900px) and (orientation:portrait){.map{height:auto;aspect-ratio:1.5}.artbox{width:100%}.side{grid-template-columns:1fr}.detail{gap:9px}}\n@media(max-width:590px){.shell{padding:10px 8px}.stagehead{position:static;background:#23202a;padding:8px 12px}.stagehead small{display:none}.tabs{position:static;display:flex;flex-direction:row-reverse;justify-content:center;padding:3px;border-radius:0;border-inline:0}.tabs button{flex:1;max-width:130px}.stage{display:flex;flex-direction:column}.map{aspect-ratio:1.5;height:auto}.artbox{height:100%;width:100%}.zone .dot{width:26px;height:26px}.zone .name{font-size:10px;top:33px}.side{padding:8px 11px}.detail{gap:6px 12px}.detail h3{min-width:100%}.actions{padding-top:7px}}\n\n.lit.on{background:radial-gradient(ellipse 2.7% 3.8% at var(--fx) var(--fy),var(--core) 0%,transparent 100%),radial-gradient(ellipse var(--rx) var(--ry) at var(--fx) var(--fy),var(--glow) 0%,var(--halo) 28%,transparent 100%),radial-gradient(ellipse var(--rx2) var(--ry2) at var(--fx2) var(--fy2),var(--glow) 0%,var(--halo) 27%,transparent 100%);opacity:var(--strength)}.lit.unknown{background:none;opacity:1;mix-blend-mode:normal}.led{position:absolute;inset:0;pointer-events:none}.led svg{width:100%;height:100%;display:block;opacity:var(--strength)}.led path{stroke:var(--led);fill:none;stroke-linecap:round}.led path:nth-child(1){stroke-width:1.12;filter:blur(2.1px)}.led path:nth-child(2){stroke-width:.30;filter:drop-shadow(0 0 4px var(--led))}.led path:nth-child(3){stroke:#fff;stroke-width:.09;opacity:.68}.zone.unknown:disabled .dot{border-style:dashed;background:#594864}.fault-label{font-size:11px;color:#f3e9fe}\n\n/* Phase 2: map-first shell, shared by the offline preview and the generic HA card. */\n:host{--ink:#f4f8fa}:host{background:#152022}.shell{background:radial-gradient(ellipse at 50% 0%,#24343a,#111b1e 64%)}.shell{max-width:1610px;padding:14px clamp(10px,2vw,30px) 12px}.header{margin-bottom:9px}.brand h1{font-size:clamp(22px,3vw,33px)}.eyebrow{color:#bfdce3}.mark{background:#233940;border-color:#65838b;color:#d3f1f6}.control-chip{border:1px solid #668188;background:#203239;border-radius:999px;color:#eff9fb;min-height:44px;padding:0 13px;font-weight:720;font-size:13px}.control-chip[aria-pressed=true]{background:#a8e8e6;color:#142e35;border-color:#a8e8e6}.header-actions,.viewbar,.presets{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.viewbar{justify-content:center;margin:0 0 7px}.viewbar .control-chip{min-height:44px}.stage{border-color:#4c626b;background:#141d1e}.stagehead{display:none}.map{height:min(63dvh,730px);margin:0}.artbox{width:min(100%,calc(min(63dvh,730px) * 1.5))}.tabs{top:50%;transform:translateY(-50%);left:12px;max-height:calc(100% - 20px);overflow:auto;padding:5px;border:1px solid #627b85;background:#1b2a30;border-radius:999px;scrollbar-width:thin}.tabs button{border-radius:50%;height:44px;width:44px;padding:0;color:#eaf5f8;font-size:16px}.tabs [aria-selected=true]{background:#244453;color:#e9faff;box-shadow:inset 0 0 0 2px #71dff7}.map-name{font-size:13px;font-weight:740;white-space:nowrap;color:#dfedf0}.bar{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;margin:10px 0}.side{background:#1a292e;border-color:#56727a}.count,.detail p,.rooms-drawer summary,.actions{color:#daeaed}.quiet,.swatch,.toggle{background:#243940;border-color:#6d898f;color:#eef8fa}.control-chip:focus-visible,.zone:focus-visible{outline-color:#a2ebf5}.shell[data-mode=overview] .detail{display:none}.shell[data-mode=overview] .side{grid-template-columns:1fr}.shell[data-mode=overview] .rooms-drawer{grid-column:auto}.bar[hidden],.presets[hidden],.actions[hidden]{display:none}.actions{padding-top:5px}.zone .name{z-index:2}.fault{color:#ffd4d4}.network{color:#d8e8ed;background:#1a2a31;border-color:#58767f}.network i{background:#aadddf}.map-name{direction:inherit}\n@media(max-width:900px) and (orientation:portrait){.map{height:auto;aspect-ratio:1.5}.artbox{width:100%}.side{grid-template-columns:1fr}}\n@media(max-width:590px){.header{margin-bottom:7px}.header-actions{gap:4px;justify-content:end}.control-chip{font-size:12px;padding:0 8px}.header .network{display:none}.stage{overflow:hidden}.tabs{position:static;transform:none;border-radius:0;display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:flex-start;overscroll-behavior-inline:contain;padding:5px 7px;border:0;border-bottom:1px solid #526a71;max-height:none;direction:inherit;background:#17292e}.tabs button{flex:0 0 44px;height:44px;min-width:44px}.artbox{width:100%;height:100%}.map{height:auto;aspect-ratio:1.5}.bar{margin:6px 0;gap:5px}.side{margin-top:4px}.detail h3{min-width:100%}.actions{font-size:11px}.shell{padding-inline:8px}}\n\n.floor-actions{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:4px 12px;flex-wrap:wrap}.floor-actions .bar{margin:0}.floor-actions .rooms-drawer[open]{flex:1 1 100%}.floor-actions .rooms-drawer[open]+.bar{margin-inline:auto}.shell:not([data-mode=overview]) .floor-actions{align-self:start}\n@media(max-width:590px){.floor-actions .rooms-drawer{flex:1 1 100%}.floor-actions .bar{margin-inline:auto}}\n\n.aux-devices{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;margin-top:1px}.aux-title{font-size:12px;font-weight:700}.aux-devices .quiet,.device-reading{font-size:12px;white-space:normal;text-align:start}.aux-devices bdi{display:inline-block;color:#c5dbe2;margin-inline-start:3px;font-weight:500}.device-reading{padding:6px 9px;border:1px solid #6d898f;border-radius:10px}.aux-devices button:disabled,#ha-scenes button:disabled{border-style:dashed;opacity:.76}.control-chip:disabled{opacity:.72}#ha-scenes{margin-inline-start:auto}#room-devices{grid-column:1/-1}#room-devices[hidden]{display:none}.zone.unbound:disabled .dot{opacity:.62}.zone.unbound[data-pick] .dot{border-color:#a3c5ce;background:#2a4751;font-size:22px}.zone.unknown[data-pick] .dot{border-style:dashed;background:#594864}\n.shutter-art{position:absolute;inset:0;pointer-events:none;overflow:hidden;direction:ltr}.shutter-window{position:absolute;left:var(--sx);top:var(--sy);width:var(--sw);height:var(--sh);background:#99eef83b;border:1px solid #95ced5a6;border-radius:2px;overflow:hidden}.shutter-window span{display:block;width:100%;height:100%;transform:scaleY(var(--closure));transform-origin:top;transition:transform .36s ease;background:repeating-linear-gradient(#29353b 0 3px,#6c8790 3px 4px)}.shutter-window[data-known=false]{border-style:dashed;background:#0c20252f}.shutter-window[data-known=false] span{visibility:hidden}.shutter-controls{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:6px}.shutter-controls[hidden]{display:none}.shutter-row{display:flex;align-items:center;flex-wrap:wrap;gap:5px 8px;padding:5px 8px;border:1px solid #66818a;border-radius:10px}.shutter-row strong{flex:1 1 90px;font-size:13px;overflow-wrap:anywhere}.shutter-row button{min-height:44px}.shutter-row input{width:90px;max-width:35%;direction:ltr}.shutter-row output{font-size:12px;color:#d2e7eb;min-width:2.5em;text-align:center}@media(max-width:590px){.shutter-row{gap:4px 6px}.shutter-row strong{flex:1 1 65px}.shutter-row input{width:64px;max-width:24%}.shutter-row button{padding-inline:8px}}.shutter-row small{color:#d2e7eb}.shutter-row :focus-visible{outline:2px solid #c4f8ff;outline-offset:2px}@media(prefers-reduced-motion:reduce){.shutter-window span{transition:none}}\n\n:host{display:block;isolation:isolate}.shell{min-height:0;border-radius:18px}.map{height:auto;aspect-ratio:1.8;max-height:60dvh}.artbox{height:100%;width:min(83.4%,90dvh,900px)}@media(max-width:590px){.map{aspect-ratio:1.5;max-height:none}.artbox{width:100%}}</style>";
const MARKUP="<main class=\"shell\" data-mode=\"detail\"><header class=\"header\"><div class=\"brand\"><span class=\"mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M3 10 12 3l9 7v10H3zM9 20v-7h6v7\"/></svg></span><div><p class=\"eyebrow\" id=\"eyebrow\"></p><h1 id=\"title\"></h1></div></div><div class=\"header-actions\"><span class=\"network\"><i></i><span id=\"status\"></span></span><button class=\"control-chip\" id=\"language\" type=\"button\"></button></div></header>\n<div class=\"viewbar\" role=\"group\" id=\"views\"><button class=\"control-chip\" id=\"view-overview\" type=\"button\" data-view=\"overview\"></button><button class=\"control-chip\" id=\"view-detail\" type=\"button\" data-view=\"detail\"></button><span class=\"map-name\" id=\"floor-name\"></span></div>\n<div class=\"workspace\"><section class=\"stage\" id=\"stage\"><div id=\"tabs\" class=\"tabs\" role=\"tablist\" aria-orientation=\"vertical\"></div><div id=\"map\" class=\"map\" role=\"tabpanel\" tabindex=\"0\"><div class=\"artbox\"><img class=\"art\" id=\"art\" alt=\"\"><div id=\"overlay\" class=\"overlay\" aria-hidden=\"true\"></div><div id=\"shutter-art\" class=\"shutter-art\" aria-hidden=\"true\"></div><div id=\"zonehits\" class=\"zonehits\"></div></div></div></section><aside class=\"side\" id=\"side\"><header><p class=\"count\" id=\"count\"></p><h2 id=\"side-title\"></h2></header><div id=\"detail\" class=\"detail\"></div><p class=\"fault\" id=\"fault\" role=\"status\"></p><div class=\"floor-actions\"><details class=\"rooms-drawer\" id=\"drawer\"><summary id=\"drawer-title\"></summary><div id=\"rooms\" class=\"rooms\"></div></details><div class=\"bar\" id=\"preset-bar\"><div class=\"presets\" role=\"group\" id=\"presets\"><button class=\"control-chip\" id=\"scene-on\" type=\"button\" data-preset=\"on\"></button><button class=\"control-chip\" id=\"scene-evening\" type=\"button\" data-preset=\"evening\"></button><button class=\"control-chip\" id=\"scene-off\" type=\"button\" data-preset=\"off\"></button></div></div><div id=\"ha-scenes\" class=\"presets\" role=\"group\" hidden></div></div><div id=\"shutter-controls\" class=\"shutter-controls\" role=\"group\" hidden></div><div id=\"room-devices\" hidden></div></aside></div>\n<footer class=\"actions\" id=\"demo-actions\"><p id=\"disclaimer\"></p><div class=\"control-actions\"><button class=\"quiet\" id=\"unavailable\" type=\"button\"></button><button class=\"quiet\" id=\"reset\" type=\"button\"></button></div></footer><div class=\"ann\" id=\"ann\" role=\"status\" aria-live=\"polite\"></div><noscript><p class=\"noscript\">JavaScript is needed for the interactive preview.</p></noscript></main>";
const GENIE_COMPACT_STYLES="<style>:host{display:block;isolation:isolate;container-type:inline-size}\n.gc,.gc *,.gc *::before,.gc *::after{box-sizing:border-box}\n.gc{--gc-base:#17181b;--gc-ink:#f5f4ef;--gc-dim:#d2d0ca;--gc-line:#fff3;--gc-surface:#292b2dcc;--gc-focus:#e9e4c7;--gc-rail:44px;position:relative;isolation:isolate;display:grid;grid-template-rows:auto minmax(0,1fr) auto;min-width:0;min-height:210px;height:var(--genie-card-height,calc(100dvh - 86px));overflow:hidden;border-radius:16px;background:var(--gc-base);color:var(--gc-ink);font:14px/1.35 system-ui,sans-serif;color-scheme:dark}\n.gc button{font:inherit;color:inherit;border:0;background:transparent;cursor:pointer}\n.gc button:disabled{cursor:default;opacity:.59}\n.gc button:focus-visible,.gc input:focus-visible{outline:2px solid var(--gc-focus);outline-offset:-3px}\n.gc [hidden]{display:none!important}\n.gc-top,.gc-bottom{z-index:2;min-width:0;min-height:44px;display:flex;align-items:center;gap:12px;padding-inline:10px;background:var(--gc-surface);backdrop-filter:blur(15px) saturate(130%);border-block-end:1px solid var(--gc-line)}\n.gc-identity,.gc-live,.gc-categories,.gc-count,.gc-network{display:flex;align-items:center;gap:9px;min-width:0;white-space:nowrap}\n.gc-identity{flex:1 1 auto}.gc-identity strong{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gc-identity span,.gc-count,.gc-network{font-size:12px;color:var(--gc-dim)}\n.gc-identity time,.gc-count bdi{font-variant-numeric:tabular-nums;direction:ltr}\n.gc-live{gap:9px}.gc-count{gap:3px}.gc-count svg{width:15px;height:15px}.gc-network{gap:5px}.gc-network i{width:7px;height:7px;border-radius:50%;background:#efaa79}.gc-network.up i{background:#a5d4b4;box-shadow:0 0 7px #a5d4b450}\n.gc .gc-choice{font-size:12px;padding:5px 8px;min-height:32px;white-space:nowrap;border-radius:8px}.gc .gc-choice[aria-pressed=true]{border:1px solid var(--gc-line);background:#fff2}\n.gc .gc-more,.gc-floors button,.gc-panel header button{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px}\n.gc .gc-more:hover,.gc-floors button:hover,.gc button:not(:disabled).gc-choice:hover{background:#fff2}\n.gc-stage{display:grid;place-items:center;min-width:0;min-height:0;position:relative;overflow:hidden;background:#131517}\n.gc-plane{position:relative;direction:ltr;width:0;height:0;isolation:isolate}\n.gc-plane img,.gc-lights,.gc-shutters,.gc-targets,.gc-light,.gc-led{position:absolute;inset:0;width:100%;height:100%}\n.gc-plane img{object-fit:contain;display:block}.gc-lights,.gc-shutters,.gc-targets{pointer-events:none}\n.gc-light{-webkit-mask:var(--gc-mask) center / 100% 100%;mask:var(--gc-mask) center / 100% 100%}.gc-light i{position:absolute;inset:0;opacity:0;pointer-events:none}.gc-light i:first-child{background:#000}.gc-light i:last-child{background:var(--gc-tint,transparent)}.gc-light[data-light-state=off] i:first-child{opacity:.50}.gc-light[data-tint=on] i:last-child{opacity:.085}.gc-marker[data-tap-light]{touch-action:pan-y;user-select:none;-webkit-touch-callout:none}.gc-marker[data-tap-light][aria-disabled=true]{cursor:default}\n@media(prefers-reduced-motion:no-preference){.gc-light i{transition:opacity 350ms ease}}\n.gc-led{overflow:visible}.gc-led path{fill:none;stroke-width:1.3;filter:drop-shadow(0 0 2px #fff7)}\n.gc-slat{position:absolute;left:var(--gx);top:var(--gy);border:1px solid #c7e9ed91;border-radius:2px;overflow:hidden;background:#afe0e81a}\n.gc-slat::after{content:'';display:block;height:100%;transform:scaleY(var(--gc-closure));transform-origin:top;background:repeating-linear-gradient(#272c30 0 3px,#819192 3px 4px)}\n.gc-slat[data-known=false]{border-style:dashed;opacity:.6}\n.gc .gc-marker{position:absolute;left:var(--gx);top:var(--gy);width:44px;height:44px;padding:0;display:grid;place-items:center;transform:translate(-50%,-50%);pointer-events:auto;border-radius:50%;background:none;filter:drop-shadow(0 2px 3px #000a)}\n.gc .gc-marker::before{content:'';display:block;position:absolute;inset:6px;border:1px solid #f6f5ea9e;border-radius:50%;background:#22252de8;z-index:-1}\n.gc .gc-marker:hover::before,.gc .gc-marker:focus-visible::before{border-color:white;background:#45474c}\n.gc .gc-marker.is-on{color:#211b0c}.gc .gc-marker.is-on::before{border-color:#ffe1a0;background:#ffe0a0}.gc .gc-marker.is-open::before{border-color:#bfe1d4;background:#435c55}.gc .gc-marker.is-unavailable::before{border-style:dashed;background:#2f3034;color:#9b9b9b}\n.gc-floors{direction:ltr;position:absolute;left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 12px);display:flex;flex-direction:column;gap:2px;overflow:auto;scrollbar-width:thin;border-radius:13px;padding:3px;background:#2023269e;backdrop-filter:blur(12px);border:1px solid var(--gc-line)}\n.gc-floors button[aria-current=true]{background:#f2f0e7e8;color:#22251f;font-weight:730}\n.gc-bottom{border-block-end:0;border-block-start:1px solid var(--gc-line);justify-content:center;overflow:auto;scrollbar-width:thin}\n.gc-bottom button{flex:0 0 auto;min-height:43px;display:flex;align-items:center;gap:6px;white-space:nowrap;padding-inline:10px}.gc-bottom svg{width:14px;height:14px}\n.gc-dialog{width:min(388px,calc(100% - 28px));max-height:min(74dvh,550px);padding:0;overflow:auto;border:1px solid #ffffff4a;border-radius:19px;background:#222429ef;color:var(--gc-ink);box-shadow:0 18px 75px #0007;backdrop-filter:blur(24px) saturate(135%)}\n.gc-dialog::backdrop{background:#0e10124d;backdrop-filter:blur(2px)}.gc-panel{padding:10px 14px 14px}.gc-panel header{display:flex;align-items:center;justify-content:space-between;gap:7px}.gc-panel h2{margin:0;font-size:19px;overflow-wrap:anywhere}.gc-panel h3{margin:14px 0 4px;font-size:13px;color:var(--gc-dim)}.gc-panel p{margin:6px 0 10px}.gc-panel .gc-hint,.gc-menu-clock{color:var(--gc-dim);font-size:13px}.gc-menu-categories,.gc-controls{display:flex;flex-wrap:wrap;gap:7px}\n.gc-controls button,.gc-rows button{min-height:44px;border:1px solid var(--gc-line);border-radius:9px;padding:7px 12px;text-align:start;background:#ffffff0c}.gc-rows{display:grid;gap:5px}.gc-rows button,.gc-rows p{display:flex;align-items:center;justify-content:space-between;gap:10px;overflow-wrap:anywhere}.gc-rows bdi{color:var(--gc-dim)}.gc-panel .gc-color{border-inline-start:4px solid var(--gc-swatch)}.gc-panel .gc-color[aria-pressed=true]{background:#fff3}\n.gc-slider{display:grid;grid-template-columns:auto minmax(0,1fr) 35px;align-items:center;gap:8px;margin:7px 0;min-height:44px}.gc-slider input{width:100%;direction:ltr;accent-color:#d4e4d3}.gc-slider output{direction:ltr;text-align:end;font-variant-numeric:tabular-nums}.gc-status:empty{display:none}.gc-status{position:fixed;z-index:9;inset-inline:20px;bottom:20px;margin:0 auto;width:max-content;max-width:80%;padding:10px 16px;border-radius:10px;background:#272a2c}\n@container (max-width:720px){.gc-identity #gc-greeting,.gc-categories{display:none}.gc-top{gap:7px;padding-inline:7px}}\n@container (max-width:390px){.gc-identity{gap:5px}.gc-identity #gc-day,.gc-network span{display:none}.gc-top{padding-inline:5px}.gc .gc-marker::before{inset:9px}.gc .gc-marker svg{width:14px;height:14px}.gc-floors{left:3px}.gc-live{gap:6px}}\n@media(max-width:540px) and (orientation:portrait){.gc{height:var(--genie-card-height,auto);max-height:calc(100dvh - 80px);border-radius:13px}.gc-stage{width:100%;aspect-ratio:var(--gc-image-ratio,1.5);max-height:calc(100dvh - 171px)}.gc-floors{gap:1px}}\n@media(prefers-reduced-motion:no-preference){.gc-slat::after{transition:transform .26s ease}.gc-choice,.gc-marker::before{transition:background .15s ease}}\n.gc-floors{transform:none}.gc-floors .gc-rail-menu,.gc-compact-rail [data-floor]{display:none}.gc-floors.gc-compact-rail .gc-rail-menu{display:flex;align-items:center;justify-content:center;gap:2px;background:#f7f2dc29}.gc-rail-menu svg{width:16px;height:16px}.gc-rail-menu bdi{font-size:11px}.gc-rows button[aria-current=true]{border-color:#f9f6e090;background:#fff2}\n\n/* The floor image is the only artwork; the host supplies the surrounding surface. */\n.gc{--gc-ink:var(--primary-text-color,var(--ha-color-text-primary,#232628));--gc-dim:var(--secondary-text-color,var(--ha-color-text-secondary,#545b60));--gc-line:var(--divider-color,var(--ha-color-border-neutral-quiet,#8d95936a));--gc-focus:var(--ha-color-focus,var(--primary-color,#146fb5));--gc-local:var(--card-background-color,var(--ha-color-fill-neutral-quiet-resting,#f6f7f8));--gc-selected:var(--ha-color-fill-primary-quiet-resting,color-mix(in srgb,var(--primary-color,#146fb5) 18%,var(--gc-local)));background:transparent;color-scheme:light dark}\n.gc-stage{background:transparent}.gc-top,.gc-bottom{background:transparent;backdrop-filter:none;box-shadow:none}\n.gc .gc-choice[aria-pressed=true],.gc-floors button[aria-current=true],.gc-rows button[aria-current=true]{background:var(--gc-selected);color:var(--gc-ink);border-color:var(--gc-line);font-weight:740}\n.gc-floors,.gc-floors.gc-compact-rail .gc-rail-menu{background:var(--gc-local);box-shadow:0 3px 10px #0003}\n.gc .gc-marker{color:#fff}.gc .gc-marker::before{background:#24282de8;border-color:#fff9;box-shadow:0 1px 5px #0008}.gc .gc-marker:hover::before,.gc .gc-marker:focus-visible::before{background:#34383f}.gc .gc-marker.is-on{color:#251b08}.gc .gc-marker.is-on::before{background:#ffe4a7;border-color:#fff4d7}.gc .gc-marker.is-open::before{border:2px solid #f9f9f8}.gc .gc-marker.is-unavailable::before{border-style:dashed;background:#42474b}.gc .gc-marker:focus-visible{outline-color:#fff;filter:drop-shadow(0 0 3px #000)}\n.gc-dialog{background:var(--gc-local);color:var(--gc-ink);border-color:var(--gc-line);backdrop-filter:none}.gc-dialog::backdrop{background:#1116;backdrop-filter:none}.gc-controls button,.gc-rows button{background:transparent;border-color:var(--gc-line)}.gc-controls button:hover,.gc-rows button:hover,.gc .gc-more:hover,.gc-floors button:hover,.gc button:not(:disabled).gc-choice:hover{background:var(--gc-selected)}\n.gc-status{color:var(--gc-ink);background:var(--gc-local);border:1px solid var(--gc-line)}.gc-dialog .gc-cover-actions button{color:var(--gc-ink);border-color:var(--gc-line);background:transparent;box-shadow:none}.gc-dialog .gc-cover-actions button:hover{background:var(--gc-selected)}.gc .gc-cover-position{background:transparent;border-color:var(--gc-line);box-shadow:none}.gc .gc-cover-window{background:var(--gc-local);box-shadow:inset 0 0 0 1px var(--gc-line)}.gc .gc-cover-window:has(input:focus-visible){outline-color:var(--gc-focus)}\n@container(max-width:720px){.gc-identity{display:grid;grid-template-columns:minmax(0,max-content) auto minmax(0,1fr);grid-template-rows:16px 14px;column-gap:5px;row-gap:0;align-items:center}.gc-identity strong{grid-area:1/1/2/3;font-size:13px}.gc-identity time{grid-area:1/3;font-size:13px;justify-self:start}.gc-identity #gc-greeting{display:block;grid-area:2/1;font-size:10px}.gc-identity #gc-day{display:block;grid-area:2/2/3/4;font-size:10px}.gc-identity #gc-day::before{content:'·';margin-inline-end:5px}}\n\n/* Shutter position follows the real opening: glass revealed under a descending blind. */\n.gc-cover-position{display:grid;grid-template-columns:minmax(0,1fr) minmax(86px,127px);align-items:center;gap:16px;padding:10px 12px;border:1px solid #d4e2db43;border-radius:14px;background:linear-gradient(140deg,#111b19a8,#19272340);box-shadow:inset 0 1px 0 #fff1}\n.gc-cover-readout{display:grid;gap:4px;justify-items:start;color:var(--gc-dim)}.gc-cover-readout>span,.gc-cover-readout>small{font-size:12px}.gc-cover-readout output{font-variant-numeric:tabular-nums;direction:ltr;line-height:1.03;font-size:clamp(32px,7.5vw,43px);font-weight:730;letter-spacing:-.06em;color:var(--gc-ink)}\n.gc-panel .gc-cover-state{margin:1px 0 10px;font-size:13px;color:var(--gc-dim)}\n.gc-cover-window{position:relative;min-inline-size:44px;block-size:111px;border-radius:10px;background:linear-gradient(145deg,#edf7ee40,#a8c4b01f 50%,#eef9ec3d);box-shadow:0 7px 16px #0004,inset 0 0 0 1px #e2f1e586;overflow:hidden}\n.gc-cover-glass{position:absolute;inset:6px;border-radius:6px;background:linear-gradient(145deg,#6a9892 0%,#cfe0c633 42%,transparent 43% 65%,#f1fae327 66%),linear-gradient(160deg,#36606a,#7eaa9c 55%,#c4caa1);overflow:hidden;box-shadow:inset 0 2px 8px #172a2980}\n.gc-cover-glass::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(50% - 1px),#f2f7e63d calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px));pointer-events:none}\n.gc-cover-curtain{position:absolute;inset:0 0 auto;height:var(--gc-closed);background:repeating-linear-gradient(0deg,#435e57 0px,#6f8b7e 5px,#d8e7d268 6px,#1a383078 7px,transparent 8px),linear-gradient(105deg,#45645b,#7d978a);box-shadow:0 2px 6px #132e2ba6}\n.gc-cover-handle{position:absolute;left:50%;top:clamp(3px,var(--gc-closed),calc(100% - 3px));width:33%;height:5px;transform:translate(-50%,-50%);border-radius:99px;background:#fffbe7;box-shadow:0 1px 5px #102a2680;pointer-events:none}\n.gc-cover-window input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;writing-mode:vertical-lr;direction:rtl;cursor:ns-resize;touch-action:none}\n.gc-cover-window:has(input:focus-visible){outline:2px solid #fff0c7;outline-offset:2px}.gc-cover-window:has(input:hover) .gc-cover-handle{background:#fff;box-shadow:0 0 8px #e4ffdf}\n.gc-cover-actions{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-block-start:10px}.gc-cover-actions button{min-height:50px;display:grid;place-items:center;border:1px solid #dcebdd72;border-radius:12px;background:linear-gradient(160deg,#edf9e632,#edf9e610);box-shadow:inset 0 1px 0 #fff3;color:#f7faf4}.gc-cover-actions button:hover{background:#f5fff242}.gc-cover-actions svg{width:23px;height:23px;stroke-width:2}\n@media(max-width:360px){.gc-cover-position{gap:9px;padding-inline:9px}.gc-cover-window{block-size:95px}}\n</style>";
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

// Shared interactive presentation. Integrations enter through the host adapter.
const UI={
 he:{title:'מפת הבית',eyebrow:'ג׳יני · תצוגה מקדימה',ha:'ג׳יני · Home Assistant',local:'הדמיה מקומית',connected:'מחובר ל־Home Assistant',disconnected:'אין ישויות זמינות',language:'English',list:'תצוגת קומה',overview:'סקירה',detail:'תאורה ותריסים',map:'מפת קומה',floor:'בחירת קומה',art:'הדמיית קומה',rooms:'כל החדרים בקומה',controls:'בקרי החדר שנבחר',scene:'מצבי תאורה בקומה הנוכחית',onScene:'הדלקת הקומה',evening:'מצב ערב',offScene:'כיבוי הקומה',applied:'מצב התאורה בקומה עודכן',disclaimer:'בית לדוגמה. אין חיבור למכשירים אמיתיים.',reconnect:'החזר חיבור',disconnect:'הדמה ניתוק',reset:'איפוס הדגמה',resetDone:'ההדגמה אופסה',missing:'לא זמין',on:'דולק',off:'כבוי',count:(on,total)=>`תאורה פעילה: ${on} מתוך ${total}`,faults:(n)=>` · ללא נתונים: ${n}`,noData:'אין נתונים זמינים כרגע.',powerOnly:'התקן זה תומך בהדלקה ובכיבוי בלבד.',brightness:'עוצמה',colors:'גוון תאורה',gold:'זהוב',pink:'ורוד',blue:'תכלת',cover:'תריס',coverDetails:'פרטים',coverAction:'פתיחת בקרי תריס',sent:'הפעולה נשלחה ל־Home Assistant',failed:'הפעולה נכשלה ב־Home Assistant', unavailable:'אזור אחד אינו זמין',available:'החיבור בהדגמה חזר',devices:'מכשירים בחדר',quick:'תרחישים בקומה',roomDetails:'פרטי החדר',unbound:'ללא תאורה משויכת'},
 en:{title:'Home floorplan',eyebrow:'Genie · Preview',ha:'Genie · Home Assistant',local:'Offline demo',connected:'Connected to Home Assistant',disconnected:'No entities available',language:'עברית',list:'View mode',overview:'Overview',detail:'Lights and shades',map:'Floor map',floor:'Choose floor',art:'Floor illustration',rooms:'All rooms on this floor',controls:'Selected room controls',scene:'Lighting presets for this floor',onScene:'Floor lights on',evening:'Evening',offScene:'Floor lights off',applied:'Floor lighting preset applied',disclaimer:'Fictional home. No connection to real devices.',reconnect:'Restore connection',disconnect:'Simulate disconnect',reset:'Reset demo',resetDone:'Demo reset',missing:'Unavailable',on:'On',off:'Off',count:(on,total)=>`Lights on: ${on} of ${total}`,faults:(n)=>` · Unavailable: ${n}`,noData:'No data available right now.',powerOnly:'This device supports on and off only.',brightness:'Brightness',colors:'Light color',gold:'Warm',pink:'Pink',blue:'Blue',cover:'Shade',coverDetails:'Details',coverAction:'Open shade controls',sent:'Action sent to Home Assistant',failed:'Home Assistant action failed',unavailable:'One room is unavailable',available:'Demo connection restored',devices:'Room devices',quick:'Scenes on this floor',roomDetails:'Room details',unbound:'No light assigned'}
};
const GENIE_SHADES=[['gold','#ffbf65'],['pink','#f487bb'],['blue','#79bcff']];
function mountDashboard(root,{scene,assets,adapter=null,language='he',noticeByLanguage=null,toolsVisible=true}){
  const {floors,coverFloor}=parseScene(scene,assets), $=id=>root.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const state=Object.create(null), media=matchMedia('(max-width:590px)'); let lang=language==='en'?'en':'he',floor=0,selected=0,unavailable=false,cover=68,covers={},shutters={},localShutters=Object.create(null),scenes={},online=false,view='detail';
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
      const item=adapter?shutters[s.id]:{ready:true,position:localShutters[s.id]??65,features:7}, node=art.children[i];
      const pos=item?.ready?item.position:null, motion=item?.ready&&['opening','closing'].includes(item.state)?item.state:null;
      node.hidden=Boolean(adapter&&!item);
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
    const unbound=i=>adapter&&state[f.rooms[i].id].configured===false, missing=i=>adapter?!state[f.rooms[i].id].available:unavailable&&i===0, say=i=>unbound(i)?c.unbound:missing(i)?c.missing:state[f.rooms[i].id].on?c.on:c.off, roomOnly=i=>missing(i)&&state[f.rooms[i].id].devices?.length;
    const style=r=>{const s=state[r.id],h=GENIE_SHADES[s.color][1];return `--x:${r.x}%;--y:${r.y}%;--fx:${r.fx??r.x}%;--fy:${r.fy??r.y}%;--fx2:${r.fx2??r.fx??r.x}%;--fy2:${r.fy2??r.fy??r.y}%;--rx:${r.rx||7}%;--ry:${r.ry||12}%;--rx2:${r.fx2?r.rx2||6:0}%;--ry2:${r.fy2?r.ry2||10:0}%;--mask:url(${r.mask});--core:${h}ef;--glow:${h}df;--halo:${h}78;--strength:${s.level/100}`};
    let on=0,miss=0,total=0; $('overlay').innerHTML=f.rooms.map((r,i)=>{const s=state[r.id],m=missing(i);if(!unbound(i)){total++;if(m)miss++;else if(s.on)on++}const led=r.led&&s.on&&!m?`<div aria-hidden="true" class="led" style="--led:${GENIE_SHADES[s.color][1]};--strength:${s.level/100}"><svg viewBox="0 0 150 100" preserveAspectRatio="none"><path d="${r.led}"/><path d="${r.led}"/><path d="${r.led}"/></svg></div>`:'';return `<div class="lit ${m?'unknown':s.on?'on':''}" style="${style(r)}"></div>${led}`}).join('');
    $('zonehits').innerHTML=f.rooms.map((r,i)=>`<button id="zone${i}" type="button" class="zone ${unbound(i)?'unbound':missing(i)?'unknown':state[r.id].on?'on':''} ${i===selected?'active':''}" style="--x:${r.x}%;--y:${r.y}%" aria-pressed="${state[r.id].on&&!missing(i)}" aria-label="${esc(label(r,'name'))}, ${roomOnly(i)?c.roomDetails:say(i)}" ${roomOnly(i)?`data-pick="${i}"`:`data-toggle="${i}"`} ${missing(i)&&!roomOnly(i)?'disabled':''}><span class="dot" aria-hidden="true">${unbound(i)?'·':missing(i)?'!':icon}</span><span class="name" aria-hidden="true">${esc(label(r,'name'))}</span></button>`).join('');
    renderShutters(f);
    $('count').textContent=c.count(on,total)+(miss?c.faults(miss):'');
    $('rooms').innerHTML=f.rooms.map((r,i)=>`<div class="row"><button class="pick" id="pick${i}" data-pick="${i}" ${i===selected?'aria-current="true"':''}>${esc(label(r,'name'))}</button><button class="toggle" id="toggle${i}" data-toggle="${i}" aria-label="${esc(label(r,'name'))}, ${say(i)}" aria-pressed="${state[r.id].on&&!missing(i)}" ${missing(i)?'disabled':''}>${say(i)}</button></div>`).join('');
    const r=f.rooms[selected],s=state[r.id];$('detail').innerHTML=`<h3>${esc(label(r,'name'))} · ${say(selected)}</h3>${unbound(selected)?'':missing(selected)?`<p>${c.noData}</p>`:!s.dimmer?`<p>${c.powerOnly}</p>`:`<label class="level">${c.brightness} <input id="brightness" type="range" min="1" max="100" value="${s.level}"><bdi id="brightnessv">${s.level}%</bdi></label>${s.rgb?`<div role="group" class="swatches" aria-label="${c.colors}">${GENIE_SHADES.map(([n,h],i)=>`<button id="color${i}" class="swatch" style="--s:${h}" aria-label="${c[n]}" aria-pressed="${s.color===i}" data-color="${i}"><span></span></button>`).join('')}</div>`:''}`}${!adapter&&f.id===coverFloor?`<label class="level cover-control">${c.cover} <input id="cover" type="range" min="0" max="100" value="${cover}"><bdi id="coverv">${cover}%</bdi></label>`:''}${cv?`<div class="level cover-control">${c.cover} ${!cv.ready?`<span>${c.missing}</span>`:`${cv.adjustable&&cv.position!==null?`<input id="coverpos" aria-label="${c.cover}" type="range" min="0" max="100" value="${cv.position}"><bdi id="coverv">${cv.position}%</bdi>`:''}<button id="cover" class="quiet" aria-label="${c.coverAction}">${cv.position!==null&&(!cv.adjustable)?`${cv.position}% · `:''}${c.coverDetails}</button>`}</div>`:''}`;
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
    else if(d.color!==undefined){const r=skill().rooms[selected],s=state[r.id];if(adapter){if(s.rgb)send(r,'color',+d.color)}else{s.color=+d.color;s.on=true;render()}}
    else if(d.view){view=d.view;render()}
    else if(d.preset&&!adapter){skill().rooms.forEach((r,i)=>{if(unavailable&&i===0)return;const s=state[r.id];s.on=d.preset!=='off';if(d.preset==='on')s.level=100;if(d.preset==='evening'){s.level=31;s.color=0}});render();ann(t().applied)}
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

// Compact Home Assistant card. The editor and legacy offline walkthrough keep their own presentation.
const GENIE_CARD_COPY = {
  he: {home:'מפת הבית', morning:'בוקר טוב', afternoon:'צהריים טובים', evening:'ערב טוב', night:'לילה טוב', connected:'מחובר', offline:'לא מחובר', lights:'תאורה ותריסים', climate:'מיזוג', media:'מדיה', options:'עוד', rooms:'כל החדרים', loose:'תריסים ללא מיקום', off:'כבוי', on:'דולק', absent:'לא זמין', open:'פתח', stop:'עצור', close:'סגור', dismiss:'סגור חלונית', position:'אחוז פתיחה',adjustPosition:'גרור מעלה לפתיחה',positionUnknown:'אחוז הפתיחה לא ידוע', details:'פרטים נוספים',holdHelp:'לחיצה קצרה להדלקה או לכיבוי, לחיצה ארוכה לפרטים נוספים', empty:'אין פקדים זמינים לחדר הזה.', tools:'שליטה בתצוגה', floor:'בחירת קומה', level:'עוצמה', scenes:'תרחישים', lightsOn:'אורות דולקים', shuttersOpen:'תריסים פתוחים', unplaced:'לא הוגדר מיקום על המפה', shade:'תריס', unknown:'מצב לא ידוע', states:{open:'פתוח',closed:'סגור',opening:'נפתח',closing:'נסגר'}, failed:'הפעולה לא הצליחה'},
  en: {home:'Home floorplan', morning:'Good morning', afternoon:'Good afternoon', evening:'Good evening', night:'Good night', connected:'Connected', offline:'Offline', lights:'Lights and shades', climate:'Climate', media:'Media', options:'More', rooms:'All rooms', loose:'Unplaced shades', off:'Off', on:'On', absent:'Unavailable', open:'Open', stop:'Stop', close:'Close', dismiss:'Dismiss panel', position:'Open position',adjustPosition:'Slide up to open',positionUnknown:'Open position unavailable', details:'More details',holdHelp:'Short press to toggle; hold for more options', empty:'No controls are available for this room.', tools:'Display controls', floor:'Choose floor', level:'Brightness', scenes:'Scenes', lightsOn:'Lights on', shuttersOpen:'Shades open', unplaced:'No map position set', shade:'Shade', unknown:'Unknown state', states:{open:'Open',closed:'Closed',opening:'Opening',closing:'Closing'}, failed:'The action failed'},
};
const GENIE_CARD_ICONS = {
  light:'<path d="M8 14a6 6 0 1 1 8 0c-.8.7-1 1.5-1 2h-6c0-.5-.2-1.3-1-2Zm2 5h4m-3 2h2"/>',
  shade:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 8h16M4 12h16M4 16h16"/>',
  climate:'<path d="M3 8h12a2.5 2.5 0 1 0-2.5-2.5M3 12h17M3 16h10a2.5 2.5 0 1 1-2.5 2.5"/>',
  media:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8m-6-13 5 3-5 3z"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  coverUp:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
  coverStop:'<rect x="7" y="7" width="10" height="10" rx="1" fill="currentColor" stroke="none"/>',
  coverDown:'<path d="M12 5v14m-6-6 6 6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  scene:'<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  floor:'<path d="m3 8 9-5 9 5-9 5-9-5zm0 5 9 5 9-5M3 18l9 5 9-5"/>',
};
const genieCardIcon = key => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GENIE_CARD_ICONS[key]}</svg>`;
const genieCardEsc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genieCardLayout = `<main class="gc" aria-label="Genie Floorplan">
  <header class="gc-top"><div class="gc-identity"><strong id="gc-home"></strong><span id="gc-greeting"></span><span id="gc-day"></span><time id="gc-time"></time></div><div id="gc-live" class="gc-live"></div><div id="gc-categories" class="gc-categories"></div><button type="button" class="gc-more" id="gc-more" data-open="menu" aria-haspopup="dialog">${genieCardIcon('more')}</button></header>
  <section id="gc-stage" class="gc-stage"><div id="gc-plane" class="gc-plane"><img id="art" alt=""><div class="gc-lights" id="gc-lights" aria-hidden="true"></div><div class="gc-shutters" id="gc-shutters" aria-hidden="true"></div><div class="gc-targets" id="gc-targets"></div></div><nav id="gc-floors" class="gc-floors"></nav></section>
  <footer class="gc-bottom" id="gc-bottom" hidden></footer>
  <dialog class="gc-dialog" id="gc-dialog" aria-labelledby="gc-dialog-label"><div class="gc-panel"><header><h2 id="gc-dialog-label"></h2><button type="button" id="gc-dismiss" data-dismiss>${genieCardIcon('close')}</button></header><div id="gc-panel-content"></div></div></dialog>
  <p id="gc-status" class="gc-status" role="status"></p></main>`;

function mountCompactGenie(root,{floors,language='en',homeName='',adapter}) {
  const $=id=>root.getElementById(id), esc=genieCardEsc, icon=genieCardIcon;
  const c=GENIE_CARD_COPY[language]||GENIE_CARD_COPY.en, locale=language==='he'?'he-IL':'en-GB';
  const shell=$('gc-home').closest('main'), stage=$('gc-stage'), plane=$('gc-plane'), art=$('art'), dialog=$('gc-dialog');
  const controls=new AbortController(), on=(el,event,fn)=>el.addEventListener(event,fn,{signal:controls.signal});
  let floor=0, category='lights', state={}, panel=null, opener=null, last='', panelMarkup='', snapshotKey='', noticeTimer=0, drawing=false, changesPending=false, pendingCoverPosition=null, pressedLight=null, lightClick=null, overlayFloor=null;
  shell.lang=language;shell.dir=language==='he'?'rtl':'ltr';$('gc-home').textContent=homeName||c.home;
  $('gc-more').ariaLabel=c.options;$('gc-dismiss').ariaLabel=c.dismiss;$('gc-floors').ariaLabel=c.floor;
  const current=()=>floors[floor], itemName=(o,key)=>language==='en'&&o[`${key}En`]?o[`${key}En`]:o[key];
  const button=(label,attrs='',body=esc(label))=>`<button type="button" ${attrs}>${body}</button>`;
  const active=(entry)=>entry?.ready && (entry.position!==null ? entry.position>0 : entry.state==='open');
  const clock=()=>{const now=new Date(),h=now.getHours();$('gc-greeting').textContent=h>=5&&h<12?c.morning:h>=12&&h<17?c.afternoon:h>=17&&h<22?c.evening:c.night;$('gc-day').textContent=new Intl.DateTimeFormat(locale,{weekday:'short'}).format(now);$('gc-time').textContent=new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit',hour12:false}).format(now);$('gc-time').dateTime=now.toISOString()};
  const timer=setInterval(clock,1000);clock();
  function fit(){
    const ratio=art.naturalWidth/art.naturalHeight;
    if(!ratio||!Number.isFinite(ratio))return;
    shell.style.setProperty('--gc-image-ratio',String(ratio));
    const rect=stage.getBoundingClientRect(), w=Math.min(rect.width,rect.height*ratio);
    plane.style.width=`${w}px`;plane.style.height=`${w/ratio}px`;
    const rail=$('gc-floors');const railX=(rect.width-w)/2+Math.min(8,w/45);rail.style.left=`${railX}px`;rail.classList.remove('gc-compact-rail');const railWidth=rail.offsetWidth, railHeight=rail.offsetHeight;
    const offsetX=(rect.width-w)/2, offsetY=(rect.height-w/ratio)/2;
    const f=current(), candidates=[...f.rooms.map(r=>[r.x,r.y]),...placed().map(s=>[s.x+s.width/2,s.y+s.height/2])];
    const bands=[(rect.height-railHeight)/2,6,rect.height-railHeight-6];
    const fits=y=>y>=0&&candidates.every(([x,o])=>offsetX+x/100*w>railX+railWidth+22||offsetY+o/100*w/ratio+23<y||offsetY+o/100*w/ratio-23>y+railHeight);
    const safe=bands.find(fits);
    rail.classList.toggle('gc-compact-rail',safe===undefined);
    const collapsed=rail.offsetHeight, small=[6,rect.height-collapsed-6,(rect.height-collapsed)/2].find(y=>y>=0&&candidates.every(([x,o])=>offsetX+x/100*w>railX+rail.offsetWidth+22||offsetY+o/100*w/ratio+23<y||offsetY+o/100*w/ratio-23>y+collapsed));
    rail.style.top=`${safe??small??6}px`;
  }
  const observer=new ResizeObserver(fit);observer.observe(stage);on(art,'load',fit);
  function counts(){
    const lights=new Map(), covers=new Map();
    for(const f of floors){
      for(const r of f.rooms){const x=state.rooms?.[r.id];if(x?.key)lights.set(x.key,x);}
      for(const s of f.shutters){const x=state.shutters?.[s.id];if(x?.key)covers.set(x.key,x);}
      for(const x of state.unplaced?.[f.id]||[])covers.set(x.key,x);
    }
    const count=(name,kind,amount)=>{const num=state.online?amount:'–';return `<span class="gc-count" title="${esc(name)}" aria-label="${esc(name)}: ${num}">${icon(kind)}<bdi>${num}</bdi></span>`;};
    return count(c.lightsOn,'light',[...lights.values()].filter(x=>x.available&&x.on&&state.online).length)+count(c.shuttersOpen,'shade',[...covers.values()].filter(x=>active(x)&&state.online).length);
  }
  const categories=()=>['lights','climate','media'].filter(k=>k==='lights'||current().rooms.some(r=>state.rooms?.[r.id]?.devices.some(d=>d.domain===(k==='climate'?'climate':'media_player'))));
  const placed=()=>current().shutters.filter(s=>state.shutters?.[s.id]);
  const loose=()=>state.unplaced?.[current().id]||[];
  const categoryButtons=()=>categories().map(k=>button(c[k],`class="gc-choice" data-category="${k}" aria-pressed="${category===k}"`,esc(c[k]))).join('');
  const point=(x,y)=>`--gx:${x}%;--gy:${y}%`;
  const marker=(name,kind,pos,open,key,visual='',extra='')=>button(name,`class="gc-marker ${visual}" style="${pos}" data-open="${open}" data-key="${key}" aria-label="${esc(name)}" ${extra||`aria-haspopup="dialog" title="${esc(name)}"`}`,icon(kind));
  const nameHint=name=>`${name}: ${c.holdHelp}`;
  const advanced=s=>Boolean(s&&(s.dimmer||s.rgb||s.devices?.length));
  function renderRoomLights(f){
    const layer=$('gc-lights');
    if(overlayFloor!==f.id){overlayFloor=f.id;layer.replaceChildren(...f.rooms.map(r=>{const n=document.createElement('span');n.className='gc-light';n.dataset.roomMask=r.id;n.style.setProperty('--gc-mask',`url(${r.mask})`);n.append(document.createElement('i'),document.createElement('i'));return n;}));}
    [...layer.children].forEach((n,i)=>{const s=state.rooms?.[f.rooms[i].id];const known=state.online&&s?.available;
      const rgb=known&&s.on&&s.rgb?s.actualRgb:null;
      n.dataset.lightState=!known?'unknown':s.on?'on':'off';
      if(rgb){n.style.setProperty('--gc-tint',`rgb(${rgb.join(' ')})`);n.dataset.tint='on';}else{n.dataset.tint='off';n.style.removeProperty('--gc-tint');}
    });
  }
  function coverText(x){if(!state.online||!x?.ready)return c.absent;const s=c.states[x.state]||c.unknown;return x.position===null?s:`${s} · ${x.position}%`}
  function open(next,source){
    const first=!dialog.open;if(first)opener=source;
    panel=next;renderPanel();if(first)dialog.showModal();$('gc-dismiss').focus({preventScroll:true});
  }
  function renderPanel(){
    if(!panel)return;
    const previous=root.activeElement?.id, content=$('gc-panel-content');let heading='', html='';
    if(panel.kind==='floors'){
      heading=c.floor;html=`<div class="gc-rows">${floors.map((f,i)=>button(itemName(f,'label'),`data-floor="${i}" aria-current="${i===floor?'true':'false'}"`)).join('')}</div>`;
    }else if(panel.kind==='menu'){
      const groups=loose();heading=c.tools;
      html=`<p class="gc-menu-clock">${esc($('gc-greeting').textContent)} · ${esc($('gc-day').textContent)} · <bdi>${esc($('gc-time').textContent)}</bdi></p><div class="gc-menu-categories">${categoryButtons()}</div><h3>${c.rooms}</h3><div class="gc-rows">${current().rooms.map((r,i)=>button(itemName(r,'name'),`data-open="room" data-key="${i}"`)).join('')}</div>${groups.length?`<h3>${c.loose}</h3><div class="gc-rows">${groups.map((x,i)=>button(x.name,`data-open="loose" data-key="${i}"`,`${esc(x.name)} <bdi>${esc(coverText(x))}</bdi>`)).join('')}</div>`:''}`;
    } else if(panel.kind==='cover'||panel.kind==='loose'){
      const s=placed()[panel.index], looseCover=panel.kind==='loose';
      const x=looseCover?loose()[panel.index]:s&&state.shutters?.[s.id];
      heading=looseCover?(x?.name||c.shade):s?itemName(s,'name'):c.shade;
      const ready=state.online&&x?.ready, reported=ready?x.position:null;
      const adjustable=reported!==null&&Boolean(x.features&4);
      const buttons=ready?[['open',1,'coverUp'],['stop',8,'coverStop'],['close',2,'coverDown']].filter(([,flag])=>x.features&flag):[];
      const status=ready?c.states[x.state]||c.unknown:c.absent;
      const position=reported===null?'':`<div class="gc-cover-position" id="gc-cover-position" style="--gc-closed:${100-reported}%" data-adjustable="${adjustable}">
        <div class="gc-cover-readout"><span id="gc-position-label">${c.position}</span><output id="gc-range-value" ${adjustable?'for="gc-cover-range"':''}><bdi>${reported}%</bdi></output>${adjustable?`<small id="gc-position-help">${c.adjustPosition}</small>`:''}</div>
        <div class="gc-cover-window"><div class="gc-cover-glass" aria-hidden="true"><div class="gc-cover-curtain"></div>${adjustable?'<div class="gc-cover-handle"></div>':''}</div>
        ${adjustable?`<input id="gc-cover-range" aria-labelledby="gc-position-label" aria-describedby="gc-position-help" aria-valuetext="${reported}%" type="range" min="0" max="100" value="${reported}" data-reported="${reported}">`:''}</div>
      </div>`;
      html=`<p class="gc-entity-state gc-cover-state">${esc(status)}</p>${looseCover?`<p class="gc-hint">${c.unplaced}</p>`:''}${position}${ready&&reported===null&&(x.features&4)?`<p class="gc-hint">${c.positionUnknown}</p>`:''}${buttons.length?`<div class="gc-cover-actions" role="group" aria-label="${c.shade}">${buttons.map(([a,,glyph])=>button(c[a],`id="gc-${a}" data-cover-action="${a}" aria-label="${c[a]}" title="${c[a]}"`,icon(glyph))).join('')}</div>`:''}`;
    } else {
      const r=current().rooms[panel.index], s=state.rooms?.[r?.id], domain=panel.kind==='climate'?'climate':panel.kind==='media'?'media_player':'';
      heading=r?itemName(r,'name'):c.rooms;
      const choices=(s?.devices||[]).map((d,i)=>({d,i})).filter(({d})=>!domain||d.domain===domain);
      html=`${s?.configured&&!domain?`<p class="gc-entity-state">${state.online&&s.available?(s.on?c.on:c.off):c.absent}</p>${state.online&&s.available?`<div class="gc-controls">${button(s.on?c.off:c.on,'id="gc-light-toggle" data-light="toggle"')}</div>${s.dimmer?`<label class="gc-slider">${c.level}<input id="gc-light-range" type="range" min="1" max="100" value="${s.level}"><output id="gc-range-value">${s.level}%</output></label>`:''}${s.rgb?`<div class="gc-controls">${GENIE_SHADES.map(([name,color],i)=>button(UI[language][name],`aria-pressed="${s.color===i}" data-color="${i}" class="gc-color" style="--gc-swatch:${color}"`,esc(UI[language][name]))).join('')}</div>`:''}`:''}`:''}${choices.length?`<div class="gc-rows">${choices.map(({d,i})=>['sensor','binary_sensor','cover'].includes(d.domain)?`<p>${esc(d.name)} <bdi>${esc(state.online&&d.available?d.state:c.absent)}</bdi></p>`:button(d.name,`data-device="${i}" ${state.online&&d.available?'':'disabled'}`,`${esc(d.name)} <bdi>${esc(state.online&&d.available?d.state:c.absent)}</bdi>`)).join('')}</div>`:s?.configured&&!domain?'':`<p>${c.empty}</p>`}`;
    }
    $('gc-dialog-label').textContent=heading;
    if(panelMarkup!==html){panelMarkup=html;content.innerHTML=html;if(previous&&$(previous))$(previous).focus({preventScroll:true});}
  }
  function render(){
    const f=current(), focused=root.activeElement?.dataset||{};
    if(!categories().includes(category))category='lights';
    const status=state.online?c.connected:c.offline;
    $('gc-live').innerHTML=`<span class="gc-network ${state.online?'up':''}" title="${status}" aria-label="${status}"><i></i><span>${status}</span></span>${counts()}`;
    $('gc-categories').innerHTML=categoryButtons();
    if(last!==f.id){last=f.id;art.src=f.src;art.alt=itemName(f,'label');stage.setAttribute('aria-label',art.alt);}
    $('gc-floors').innerHTML=floors.map((x,i)=>button(itemName(x,'label'),`data-floor="${i}" aria-label="${esc(itemName(x,'label'))}" aria-current="${i===floor?'true':'false'}" title="${esc(itemName(x,'label'))}"`,String(i+1))).join('')+button(c.floor,`class="gc-rail-menu" data-open="floors" aria-haspopup="dialog" aria-label="${esc(c.floor)}" title="${esc(c.floor)}"`,icon('floor')+`<bdi>${floor+1}</bdi>`);
    renderRoomLights(f);
    $('gc-shutters').innerHTML=placed().map(s=>{const x=state.shutters[s.id], known=state.online&&x.ready&&x.position!==null;return `<span class="gc-slat" data-known="${known}" style="${point(s.x,s.y)};width:${s.width}%;height:${s.height}%;--gc-closure:${known?1-x.position/100:0}"></span>`}).join('');
    $('gc-targets').innerHTML=category==='lights'?f.rooms.map((r,i)=>{const x=state.rooms?.[r.id];return x?.configured?marker(itemName(r,'name'),'light',point(r.x,r.y),'room',i,state.online&&x.available?(x.on?'is-on':''):'is-unavailable',`data-tap-light aria-pressed="${state.online&&x.available&&x.on===true}" aria-disabled="${!state.online||!x.available}" title="${esc(advanced(x)?nameHint(itemName(r,'name')):itemName(r,'name'))}" ${advanced(x)?'aria-haspopup="dialog" aria-keyshortcuts="Shift+F10 Alt+Enter"':''}`):''}).join('')+placed().map((s,i)=>{const x=state.shutters[s.id];return marker(itemName(s,'name'),'shade',point(s.x+s.width/2,s.y+s.height/2),'cover',i,active(x)&&state.online?'is-open':!state.online||!x.ready?'is-unavailable':'')}).join(''):f.rooms.map((r,i)=>{const matches=state.rooms?.[r.id]?.devices.filter(d=>d.domain===(category==='climate'?'climate':'media_player'))||[];return matches.length?marker(itemName(r,'name'),category,point(r.x,r.y),category,i,matches.every(x=>!x.available)||!state.online?'is-unavailable':''):''}).join('');
    const footer=$('gc-bottom'), scenes=state.scenes?.[f.id]||[];footer.hidden=!scenes.length;footer.ariaLabel=c.scenes;
    footer.innerHTML=scenes.map((s,i)=>button(s.name,`data-scene="${i}" ${s.available&&state.online?'':'disabled'}`,icon('scene')+esc(s.name))).join('');
    if(dialog.open)renderPanel();fit();
    if(!dialog.open){
      if(focused.floor!==undefined)$('gc-floors').querySelector($('gc-floors').classList.contains('gc-compact-rail')?'.gc-rail-menu':`[data-floor="${focused.floor}"]`)?.focus({preventScroll:true});
      else if(focused.open&&focused.key!==undefined)$('gc-targets').querySelector(`[data-open="${focused.open}"][data-key="${focused.key}"]`)?.focus({preventScroll:true});
      else if(focused.category)$('gc-categories').querySelector(`[data-category="${focused.category}"]`)?.focus({preventScroll:true});
    }
  }
  function selectFloor(i){if(i===floor){if(dialog.open)dialog.close();return;}floor=i;if(dialog.open)dialog.close();render();$('gc-floors').querySelector($('gc-floors').classList.contains('gc-compact-rail')?'.gc-rail-menu':`[data-floor="${i}"]`)?.focus({preventScroll:true});}
  function action(fn){Promise.resolve().then(fn).catch(()=>{const status=$('gc-status');if(!status)return;status.textContent=c.failed;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{status.textContent=''},3500)});}
  function coverAction(a,v){if(!panel||!state.online)return;const target=panel.kind==='loose'?loose()[panel.index]:placed()[panel.index];if(!target)return;const id=panel.kind==='loose'?target.key:state.shutters?.[target.id]?.key;action(()=>adapter.cover(id,a,v));}
  const lightPressTarget=e=>e.composedPath().find(n=>n?.matches?.('button[data-tap-light]'));
  const endLightPress=(e,cancel=false)=>{
    const p=pressedLight;if(!p||p.id!==e.pointerId)return;pressedLight=null;
    const rect=p.button.getBoundingClientRect(), inside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom;
    lightClick={button:p.button,t:performance.now(),cancel:cancel||p.moved||!inside,long:performance.now()-p.t>=500};
    if(!lightClick.cancel){const i=+p.button.dataset.key,r=current().rooms[i],s=state.rooms?.[r?.id];if(lightClick.long){if(advanced(s))open({kind:'room',index:i},p.button);}else if(r&&state.online&&s?.available)action(()=>adapter.light(r,'toggle'));}
    if(changesPending&&!drawing){changesPending=false;requestAnimationFrame(()=>{if(!pressedLight)render();else changesPending=true;});}
  };
  on(root,'pointerdown',e=>{const b=lightPressTarget(e);if(!b||e.button!==0||e.isPrimary===false)return;lightClick=null;pressedLight={button:b,id:e.pointerId,t:performance.now(),x:e.clientX,y:e.clientY,moved:false};});
  on(window,'pointermove',e=>{const p=pressedLight;if(p&&p.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>10)p.moved=true;});
  on(window,'pointerup',e=>endLightPress(e));on(window,'pointercancel',e=>endLightPress(e,true));
  on(root,'contextmenu',e=>{if(lightPressTarget(e))e.preventDefault();});
  on(root,'keydown',e=>{const b=lightPressTarget(e);if(!b||!(e.key==='F10'&&e.shiftKey||e.key==='Enter'&&e.altKey||e.key==='ContextMenu'))return;e.preventDefault();const i=+b.dataset.key;if(advanced(state.rooms?.[current().rooms[i]?.id]))open({kind:'room',index:i},b);});
  on(root,'click',e=>{
    const b=e.target.closest('button'), d=b?.dataset;if(!d||!shell.contains(b))return;
    if(d.floor!==undefined)selectFloor(+d.floor);
    else if(d.tapLight!==undefined){
      if(e.detail>0)return; // Pointer release already handled; click is the keyboard/AT path.
      const r=current().rooms[+d.key],s=state.rooms?.[r?.id];if(r&&state.online&&s?.available)action(()=>adapter.light(r,'toggle'));
    }
    else if(d.open)open({kind:d.open,index:+d.key},b);
    else if(d.dismiss!==undefined)dialog.close();
    else if(d.category){category=d.category;if(dialog.open)dialog.close();render();}
    else if(d.coverAction)coverAction(d.coverAction);
    else if(d.light||d.color!==undefined){const r=current().rooms[panel?.index];if(r)action(()=>adapter.light(r,d.light||'color',+d.color));}
    else if(d.device!==undefined){const r=current().rooms[panel?.index];if(r){dialog.close();adapter.device(r,+d.device);}}
    else if(d.scene!==undefined){const f=current();action(()=>adapter.scene(f,+d.scene));}
  });
  on($('gc-floors'),'keydown',e=>{const target={ArrowUp:(floor+floors.length-1)%floors.length,ArrowDown:(floor+1)%floors.length,Home:0,End:floors.length-1}[e.key];if(target!==undefined){e.preventDefault();selectFloor(target);}});
  function paintCover(range){const value=range.value+'%';$('gc-cover-position')?.style.setProperty('--gc-closed',`${100-Number(range.value)}%`);$('gc-range-value').textContent=value;range.setAttribute('aria-valuetext',value);}
  on(root,'input',e=>{if(e.target.id==='gc-cover-range')paintCover(e.target);if(e.target.id==='gc-light-range')$('gc-range-value').textContent=e.target.value+'%'});
  on(root,'pointerdown',e=>{if(['gc-cover-range','gc-light-range'].includes(e.target.id))drawing=true;});
  function requestPosition(range,value){if(value!==Number(range.dataset.reported))coverAction('position',value);range.value=range.dataset.reported;paintCover(range);}
  // Range keyboard behavior varies with writing-mode and direction across engines.
  on(root,'keydown',e=>{const range=e.target;if(range.id!=='gc-cover-range'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const current=Number(range.value), value={ArrowUp:current+1,ArrowRight:current+1,ArrowDown:current-1,ArrowLeft:current-1,PageUp:current+10,PageDown:current-10,Home:0,End:100}[e.key];if(value===undefined)return;e.preventDefault();requestPosition(range,Math.max(0,Math.min(100,value)));});
  const release=()=>{if(drawing){drawing=false;if(changesPending){changesPending=false;requestAnimationFrame(render);}}};
  on(window,'pointerup',()=>{const slider=$('gc-cover-range');if(pendingCoverPosition!==null&&slider)requestPosition(slider,pendingCoverPosition);pendingCoverPosition=null;release();});
  on(window,'pointercancel',()=>{const slider=$('gc-cover-range');pendingCoverPosition=null;if(drawing&&slider){slider.value=slider.dataset.reported;paintCover(slider);}release();});
  on(root,'change',e=>{const value=+e.target.value;if(e.target.id==='gc-cover-range'){if(drawing)pendingCoverPosition=value;else requestPosition(e.target,value);}if(e.target.id==='gc-light-range'){const r=current().rooms[panel?.index];if(r)action(()=>adapter.light(r,'brightness',value));}});
  on(dialog,'click',e=>{if(e.target===dialog&&!(e.detail>0&&lightClick?.long&&performance.now()-lightClick.t<100))dialog.close();});
  on(dialog,'close',()=>{if(dialog.open)return;panel=null;const source=opener;opener=null;(source?.isConnected?source:source?.dataset.open&&$('gc-targets').querySelector(`[data-open="${source.dataset.open}"][data-key="${source.dataset.key}"]`)||$('gc-more'))?.focus({preventScroll:true});});
  render();
  return {update(next){const key=JSON.stringify([next.rooms,next.unplaced,next.shutters,next.scenes,next.online]);if(key===snapshotKey&&!next.force)return;snapshotKey=key;state=next;if(drawing||pressedLight)changesPending=true;else render();},dispose(){clearInterval(timer);clearTimeout(noticeTimer);observer.disconnect();controls.abort();}};
}

const GENIE_HOME_ID = /^[a-z][a-z0-9_-]{0,63}$/;
const GENIE_ENTITY = /^(light|switch|cover|climate|media_player|vacuum|camera|lock|sensor|binary_sensor|scene)\.[a-z0-9_]+$/;
const HA_RGB = ['xy','hs','rgb','rgbw','rgbww'];
const HA_DIM = ['brightness','color_temp','xy','hs','rgb','rgbw','rgbww','white'];
// Fallback for a Hebrew card hosted in a non-Hebrew HA session. Owner names stay unchanged.
const HA_HE_STATES={on:'פעיל',off:'כבוי',open:'פתוח',closed:'סגור',opening:'נפתח',closing:'נסגר',locked:'נעול',unlocked:'לא נעול',locking:'ננעל',unlocking:'משתחרר',jammed:'תקוע',docked:'בתחנת העגינה',cleaning:'מנקה',returning:'בדרך לתחנת העגינה',paused:'מושהה',idle:'ממתין',playing:'מנגן',buffering:'טוען',standby:'בהמתנה',heat:'חימום',cool:'קירור',heat_cool:'חימום וקירור',auto:'אוטומטי',dry:'ייבוש',fan_only:'אוורור',recording:'מקליט',streaming:'משדר',pending:'ממתין'};
const isRecord = value => value && typeof value==='object'&&!Array.isArray(value);
const entityDomain = id => typeof id==='string'&&GENIE_ENTITY.test(id)?id.split('.')[0]:null;
const live = value => typeof value?.state==='string'&&!['unknown','unavailable'].includes(value.state);
const sceneReady = value => typeof value?.state==='string'&&value.state!=='unavailable';
const localHomeName = value => typeof value==='string'?value.trim().slice(0,100):'';
const percent = value => Number.isFinite(value)?Math.max(0,Math.min(100,Math.round(value))):null;

class GenieFloorplan extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._generation=0}
  setConfig(config){
    if(!config||typeof config.home!=='string'||!GENIE_HOME_ID.test(config.home))throw Error('Set home to a local Genie Floorplan home ID');
    if(['scene','assets','images','entities','cover','bindings'].some(key=>Object.hasOwn(config,key)))throw Error('Store the home in the Genie Floorplan integration, not in dashboard YAML');
    this._synthetic=null;this._displayLanguage=null;this._config={home:config.home,language:config.language,homeName:localHomeName(config.home_name)};this._stop();this._connect();
  }
  _setSynthetic(config,fixture){
    this._config={language:config.language,homeName:localHomeName(config.home_name)};this._stop();this._synthetic={...fixture,bindings:{lights:config.entities||{},cover:config.cover,shutters:config.shutters||{},devices:config.devices||{},scenes:config.scenes||{}}};
    this._mount(this._synthetic);this._sync();
  }
  connectedCallback(){if(this._synthetic&&!this._dashboard)this._mount(this._synthetic);this._connect()}
  disconnectedCallback(){this._stop()}
  getCardSize(){return 7}
  set hass(hass){this._hass=hass;this._connect()}
  _lang(){return (this._displayLanguage||this._config?.language||this._hass?.language||'en').toLowerCase().startsWith('he')?'he':'en'}
  _message(kind){
    const he=this._lang()==='he';const text=({loading:he?'מפת הבית נטענת…':'Loading floorplan…',offline:he?'אין חיבור ל־Home Assistant.':'Home Assistant is disconnected.',denied:he?'אין לך הרשאה לצפות במפה הזאת.':'You do not have permission to view this floorplan.',missing:he?'המפה אינה זמינה. בדוק את ההגדרות המקומיות.':'Floorplan unavailable. Check the local Genie Floorplan setup.'})[kind];
    const panel=document.createElement('ha-card');panel.dir=he?'rtl':'ltr';panel.style.padding='16px';panel.setAttribute('role','status');panel.textContent=text;this.shadowRoot.replaceChildren(panel);
  }
  _stop(){this._generation++;this._dashboard?.dispose();this._dashboard=null;this._session=null;this._wasOffline=false;this._attempted=false;this._scene=null;this._bindings=null;this.shadowRoot.replaceChildren()}
  _connect(){
    if(!this.isConnected||!this._config)return;
    const h=this._hass;if(this._synthetic){this._sync();return}
    const user=h?.user;
    if(h?.connected===false&&user?.id&&this._dashboard&&this._session?.user===user.id&&this._session?.connection===h.connection){this._wasOffline=true;this._sync(true);return}
    if(!user?.id||h.connected===false||typeof h.callWS!=='function'){
      if(this._session||this._dashboard)this._stop();this._message(h?.connected===false?'offline':'loading');return;
    }
    if(this._wasOffline||this._session?.user!==user.id||this._session?.connection!==h.connection){this._stop();this._session={user:user.id,connection:h.connection}}
    if(this._dashboard){this._sync();return}
    if(this._attempted)return;this._attempted=true;this._message('loading');const generation=this._generation,home=this._config.home;
    Promise.resolve().then(()=>generation===this._generation?h.callWS({type:'genie_floorplan/get_home',home_id:home}):null).then(payload=>{
      if(generation!==this._generation||!this.isConnected)return;this._mount(payload);this._sync();
    }).catch(error=>{
      if(generation!==this._generation||!this.isConnected)return;this._message(error?.code==='unauthorized'?'denied':'missing');
    });
  }
  _mount(payload){
    const scene=parseScene(payload?.scene,payload?.assets), bindings=payload?.bindings;
    if(!isRecord(bindings))throw Error('Invalid Genie Floorplan bindings');
    this._scene=scene;this._bindings=bindings;
    this.shadowRoot.innerHTML=GENIE_COMPACT_STYLES+genieCardLayout;
    this._dashboard=mountCompactGenie(this.shadowRoot,{floors:scene.floors,language:this._lang(),homeName:this._config.homeName,adapter:{
      light:(r,a,v)=>this._act(r,a,v), cover:(id,a,v)=>this._actCover(id,a,v), device:(r,i)=>this._device(r,i), scene:(f,i)=>this._quick(f,i)
    }});
  }
  _id(section,id){const values=this._bindings?.[section];return isRecord(values)&&Object.hasOwn(values,id)?values[id]:undefined}
  _entity(id){const states=this._hass?.states;return entityDomain(id)&&states&&Object.hasOwn(states,id)?states[id]:undefined}
  _light(r){const id=this._id('lights',r.id), domain=entityDomain(id);return ['light','switch'].includes(domain)?id:null}
  _coverID(f){const id=this._id('covers',f.id)??(this._scene.coverFloor===f.id?this._bindings.cover:null);return entityDomain(id)==='cover'?id:null}
  _shutterID(shutter){const id=this._id('shutters',shutter.id);return entityDomain(id)==='cover'?id:null}
  _actCover(id,action,value){
    if(entityDomain(id)!=='cover'||!this._canAct())return;
    const v=this._entity(id), features=Number(v?.attributes?.supported_features);
    const service={open:['open_cover',1],close:['close_cover',2],position:['set_cover_position',4],stop:['stop_cover',8]}[action];
    if(!live(v)||!service||!(features&service[1]))return;
    const data={entity_id:id};if(action==='position'){const pos=percent(value);if(pos===null)return;data.position=pos}
    return this._hass.callService('cover',service[0],data);
  }
  _coverState(id){
    const v=this._entity(id);return {key:id,name:this._format(id,v).name,ready:live(v),state:v?.state,position:percent(v?.attributes?.current_position),features:Number(v?.attributes?.supported_features)||0};
  }
  _devices(r){const list=this._id('devices',r.id);return Array.isArray(list)?[...new Set(list.filter(x=>['climate','media_player','vacuum','camera','lock','sensor','binary_sensor','cover'].includes(entityDomain(x))))].slice(0,12):[]}
  _scenes(f){const list=this._id('scenes',f.id);return Array.isArray(list)?[...new Set(list.filter(x=>entityDomain(x)==='scene'))].slice(0,8):[]}
  _format(id,value){
    const name=value?.attributes?.friendly_name;
    let state;const he=this._lang()==='he', nativeLang=this._hass?.language?.toLowerCase().startsWith('he');
    try{state=live(value)&&he===Boolean(nativeLang)?this._hass.formatEntityState?.(value):null}catch{}
    if(live(value)&&he&&!['sensor'].includes(entityDomain(id))&&(!state||state===value.state)&&Object.hasOwn(HA_HE_STATES,value.state))state=HA_HE_STATES[value.state];
    if(!state&&live(value)){const unit=value?.attributes?.unit_of_measurement;state=value.state+(typeof unit==='string'&&unit?' '+unit:'')}
    return {name:typeof name==='string'&&name?name.slice(0,150):id, state:String(state??'').slice(0,120), available:live(value), domain:entityDomain(id)};
  }
  _more(id){if(live(this._entity(id))&&this._canAct())this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))}
  _canAct(){return this._hass?.connected!==false&&!!(this._synthetic||this._dashboard&&this._session?.user===this._hass?.user?.id)}
  _device(r,i){const id=this._devices(r)[i];if(!['sensor','binary_sensor'].includes(entityDomain(id)))this._more(id)}
  _quick(f,i){const id=this._scenes(f)[i];if(sceneReady(this._entity(id))&&this._canAct())return this._hass.callService('scene','turn_on',{entity_id:id})}
  _sync(force=false){
    if(!this._dashboard)return;
    const rooms=Object.create(null),unplaced=Object.create(null),shutters=Object.create(null),scenes=Object.create(null);
    const positioned=new Set(this._scene.floors.flatMap(f=>f.shutters.map(s=>this._shutterID(s)).filter(Boolean)));
    for(const f of this._scene.floors){
      const coverIDs=new Set([this._coverID(f)]);
      for(const r of f.rooms){
        const id=this._light(r), v=this._entity(id), a=v?.attributes||{}, modes=Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];
        const color=Array.isArray(a.rgb_color)&&a.rgb_color.length===3&&a.rgb_color.every(Number.isFinite)?GENIE_SHADES.map(x=>x[1].slice(1).match(/../g).map(v=>parseInt(v,16))).map(c=>c.reduce((sum,x,i)=>sum+(x-a.rgb_color[i])**2,0)).reduce((min,n,i,all)=>n<all[min]?i:min,0):0;
        const light=entityDomain(id)==='light', devices=this._devices(r);
        const actualRgb=Array.isArray(a.rgb_color)&&a.rgb_color.length===3&&a.rgb_color.every(Number.isFinite)?a.rgb_color.map(x=>Math.max(0,Math.min(255,Math.round(x)))):null;
        devices.filter(d=>entityDomain(d)==='cover').forEach(d=>coverIDs.add(d));
        rooms[r.id]={key:id,configured:Boolean(id),on:v?.state==='on',available:['on','off'].includes(v?.state),level:percent(a.brightness/255*100)??76,color,actualRgb,rgb:light&&modes.some(x=>HA_RGB.includes(x)),dimmer:light&&modes.some(x=>HA_DIM.includes(x)),devices:devices.map(id=>this._format(id,this._entity(id)))};
      }
      unplaced[f.id]=[...coverIDs].filter(id=>id&&!positioned.has(id)).map(id=>this._coverState(id));
      for(const s of f.shutters){const id=this._shutterID(s);if(id)shutters[s.id]=this._coverState(id);}
      scenes[f.id]=this._scenes(f).map(id=>{const v=this._entity(id);return {...this._format(id,v),available:sceneReady(v)}});
    }
    this._dashboard.update({rooms,unplaced,shutters,scenes,online:Boolean(this._hass&&this._hass.connected!==false),force});
  }
  async _act(r,action,value){
    const id=this._light(r), v=this._entity(id), domain=entityDomain(id);if(!this._canAct()||!['on','off'].includes(v?.state))return;
    if(action==='toggle')return this._hass.callService(domain,'toggle',{entity_id:id});
    if(domain!=='light')return;
    const modes=Array.isArray(v.attributes?.supported_color_modes)?v.attributes.supported_color_modes:[];
    if(action==='color'&&modes.some(x=>HA_RGB.includes(x))&&GENIE_SHADES[value])return this._hass.callService('light','turn_on',{entity_id:id,rgb_color:GENIE_SHADES[value][1].slice(1).match(/../g).map(x=>parseInt(x,16))});
    if(action==='brightness'&&modes.some(x=>HA_DIM.includes(x))&&percent(value)!==null)return this._hass.callService('light','turn_on',{entity_id:id,brightness_pct:Math.max(1,percent(value))});
  }
}
if(!customElements.get('genie-floorplan'))customElements.define('genie-floorplan',GenieFloorplan);

// The editor keeps private files in memory until an administrator presses Save.
const EDIT_TEXT={
 en:{title:'Edit floorplan',intro:'Build a floor from a picture, draw its rooms, and choose devices. Saved only on this Home Assistant.',loading:'Loading editor…',denied:'A Home Assistant administrator is required to edit this floorplan.',offline:'Home Assistant is disconnected.',failed:'The local editor could not load this home.',floor:'Floor',addFloor:'Add floor',floorName:'Floor name',upload:'Upload floor image',room:'Room',addRoom:'Add room',roomName:'Room name',area:'Draw room',light:'Draw light area',marker:'Move marker',undo:'Undo point',apply:'Apply shape',canvas:'Floor drawing surface',guide:'Click to add points, then apply the shape. On a keyboard, use the arrows and Enter. Drag the marker to move it.',entities:'Home Assistant entities',lamp:'Room light',cover:'Floor cover',device:'Room devices',scene:'Floor scenes',choose:'Choose an entity',add:'Add',remove:'Remove',removeFloor:'Remove floor',removeRoom:'Remove room',save:'Save locally',preview:'Preview',back:'Back to editing',nothing:'Add a floor image to start.',invalid:'Add an image and at least one drawn room on every floor.',tooLarge:'This draft is bigger than the 3.6 MB save limit. Use smaller floor images.',badImage:'Choose a PNG, JPEG or WebP image up to 8 MB.',badShape:'Draw at least three points around an area.',saved:'Saved to Home Assistant.',saving:'Saving…',conflict:'Another editor saved a newer version. Your draft is still here. Reload to see the saved version.',saveError:'Could not save. Your draft is still here.',draft:'Unsaved changes',shapeDone:'Shape applied.',imageDone:'Floor image loaded. Add or select a room.',previewNote:'Preview only. Controls here do not act on Home Assistant.',newFloor:'Floor ',newRoom:'Room ',sketch:'Drawing',point:'Point',building:'No image yet'},
 he:{title:'עריכת מפת הבית',intro:'העלה תמונת קומה, סמן חדרים ובחר מכשירים. השמירה היא ב־Home Assistant בלבד.',loading:'העורך נטען…',denied:'אפשר לערוך את המפה עם חשבון מנהל בלבד.',offline:'אין חיבור ל־Home Assistant.',failed:'לא ניתן לטעון את הבית מהאחסון המקומי.',floor:'קומה',addFloor:'הוסף קומה',floorName:'שם הקומה',upload:'העלה תמונת קומה',room:'חדר',addRoom:'הוסף חדר',roomName:'שם החדר',area:'סמן חדר',light:'סמן אזור תאורה',marker:'הזז סמן',undo:'בטל נקודה',apply:'שמור את הצורה',canvas:'משטח סימון הקומה',guide:'לחץ כדי להוסיף נקודות ואז שמור את הצורה. במקלדת השתמש בחצים וב־Enter. גרור את הסמן כדי להזיז אותו.',entities:'ישויות Home Assistant',lamp:'תאורת החדר',cover:'תריס בקומה',device:'מכשירים בחדר',scene:'תרחישים בקומה',choose:'בחר ישות',add:'הוסף',remove:'הסר',removeFloor:'הסר קומה',removeRoom:'הסר חדר',save:'שמור מקומית',preview:'תצוגה מקדימה',back:'חזור לעריכה',nothing:'העלה תמונת קומה כדי להתחיל.',invalid:'הוסף תמונה ולפחות חדר מסומן אחד בכל קומה.',tooLarge:'הטיוטה גדולה ממגבלת השמירה של 3.6 מ״ב. השתמש בתמונות קומה קטנות יותר.',badImage:'בחר תמונת PNG,‏ JPEG או WebP עד 8 מ״ב.',badShape:'סמן לפחות שלוש נקודות שמקיפות שטח.',saved:'השינויים נשמרו ב־Home Assistant.',saving:'השינויים נשמרים…',conflict:'העורך האחר שמר גרסה חדשה יותר. הטיוטה עדיין כאן. טען מחדש כדי לראות את הגרסה השמורה.',saveError:'לא ניתן לשמור. הטיוטה עדיין כאן.',draft:'שינויים לא שמורים',shapeDone:'הצורה נשמרה בטיוטה.',imageDone:'התמונה נטענה. הוסף או בחר חדר.',previewNote:'זו הדמיה בלבד. הבקרים אינם שולחים פעולות ל־Home Assistant.',newFloor:'קומה ',newRoom:'חדר ',sketch:'סימון',point:'נקודה',building:'עדיין אין תמונה'}
};
const PACKAGE_TEXT={
 en:{title:'Local JSON package',intro:'A package includes the floor images, masks and device mappings. Keep it private. It does not include viewer permissions.',import:'Choose JSON to import',export:'Download draft as JSON',replace:'Replace this draft?',replaceNote:'Nothing changes on Home Assistant until you save. The target map keeps its existing viewers.',newNote:'Nothing changes on Home Assistant until you save. A new map is admin-only.',apply:'Use this package',cancel:'Cancel',invalid:'This file is not a valid Genie Floorplan JSON package.',large:'The package exceeds 3.6 MB.',loaded:'Package loaded into the draft. Preview it and check the entity mappings before saving.',shutters:'Placed shutters',newShutter:'Shutter ',addShutter:'Add shutter',x:'Left (%)',y:'Top (%)',width:'Width (%)',height:'Height (%)',rectangle:'Keep the shutter rectangle inside the image.',name:'Shutter name',shutterEntity:'Cover entity',saveInvalid:'Home Assistant rejected this package. Run the local validator or check the images and mappings.'},
 he:{title:'חבילת JSON מקומית',intro:'החבילה כוללת תמונות קומות, מסכות ומיפוי מכשירים. שמור עליה כקובץ פרטי. היא לא כוללת הרשאות צפייה.',import:'בחר קובץ JSON לייבוא',export:'הורד את הטיוטה כקובץ JSON',replace:'להחליף את הטיוטה?',replaceNote:'השינויים יישמרו רק כשתלחץ על שמירה. הרשאות הצפייה במפת היעד יישארו כפי שהן.',newNote:'השינויים יישמרו רק כשתלחץ על שמירה. רק מנהלים יכולים לצפות במפה חדשה.',apply:'השתמש בחבילה',cancel:'בטל',invalid:'הקובץ אינו חבילת Genie Floorplan תקינה.',large:'גודל החבילה עולה על 3.6 מ״ב.',loaded:'החבילה נטענה לטיוטה. בדוק את התצוגה ואת מיפוי הישויות לפני השמירה.',shutters:'תריסים במפה',newShutter:'תריס ',addShutter:'הוסף תריס',x:'מרחק משמאל (%)',y:'מרחק מלמעלה (%)',width:'רוחב (%)',height:'גובה (%)',rectangle:'מקם את מלבן התריס בתוך גבולות התמונה.',name:'שם התריס',shutterEntity:'ישות התריס',saveInvalid:'החבילה לא עברה את הבדיקה ב־Home Assistant. הרץ את כלי האימות המקומי או בדוק את התמונות והמיפוי.'}
};
const MAX_HOME_PACKAGE=3_600_000;
function localPackage(d){
 if(!isRecord(d)||Object.keys(d).sort().join(',')!=='assets,bindings,scene'||!isRecord(d.bindings))throw Error('package');
 parseScene(d.scene,d.assets);const rooms=new Set(), floors=new Set(), shutters=new Set(), assets=new Set();
 for(const f of d.scene.floors){floors.add(f.id);assets.add(f.image);for(const r of f.rooms){rooms.add(r.id);assets.add(r.maskAsset)}for(const s of f.shutters||[])shutters.add(s.id)}
 if(Object.keys(d.assets).length!==assets.size||Object.values(d.assets).some(v=>typeof v!=='string'||v.length>8_500_000))throw Error('assets');
 const groups={lights:[rooms,['light','switch'],0],covers:[floors,['cover'],0],shutters:[shutters,['cover'],0],devices:[rooms,['cover','climate','media_player','vacuum','lock','camera','sensor','binary_sensor'],12],scenes:[floors,['scene'],8]};
 for(const [key,items] of Object.entries(d.bindings)){
  if(key==='cover'){if(entityDomain(items)!=='cover')throw Error('entity');continue}
  if(!Object.hasOwn(groups,key)||!isRecord(items))throw Error('bindings');
  const [locations,domains,limit]=groups[key];
  for(const [location,value] of Object.entries(items)){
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
const blankDraft=()=>({scene:{version:1,floors:[]},assets:{},bindings:{lights:{},covers:{},devices:{},scenes:{},shutters:{}}});
const pointClamp=n=>Math.max(0,Math.min(100,Math.round(n*10)/10));
function shapeArea(pts){return Math.abs(pts.reduce((sum,a,i)=>{const b=pts[(i+1)%pts.length];return sum+a[0]*b[1]-b[0]*a[1]},0));}
function maskFor(points){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();points.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*3,b*2));x.closePath();x.fill();return c.toDataURL('image/png')}
async function localRaster(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8_000_000)throw Error('format');
 const bitmap=await createImageBitmap(file);try{
  if(!bitmap.width||!bitmap.height||Math.max(bitmap.width,bitmap.height)>8192||bitmap.width*bitmap.height>32_000_000)throw Error('dimensions');
  const c=document.createElement('canvas');c.width=1200;c.height=800;const x=c.getContext('2d');x.fillStyle='#151d1e';x.fillRect(0,0,1200,800);const z=Math.min(1200/bitmap.width,800/bitmap.height),w=bitmap.width*z,h=bitmap.height*z;x.drawImage(bitmap,(1200-w)/2,(800-h)/2,w,h);return c.toDataURL('image/webp',.89);
 }finally{bitmap.close()}
}
class GenieFloorplanEditor extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.seq=0;this.cursor=[50,50];this.points=[];this.floorIx=0;this.roomIx=0;this.mode='marker'}
 setConfig(c){if(!c||typeof c.home!=='string'||!GENIE_HOME_ID.test(c.home))throw Error('Set home to a local Genie Floorplan home ID');this.config={home:c.home,language:c.language};this.clear();this.connect()}
 connectedCallback(){this.connect()}
 disconnectedCallback(){this.clear()}
 set hass(h){this._hass=h;this.connect()}
 get lang(){return (this.config?.language||this._hass?.language||'en').toLowerCase().startsWith('he')?'he':'en'}
 get t(){return EDIT_TEXT[this.lang]}
 get floor(){return this.draft?.scene.floors[this.floorIx]}
 get room(){return this.floor?.rooms[this.roomIx]}
 clear(){this.seq++;this.session=null;this.draft=null;this.revision=null;this.pendingPackage=null;this.importSequence=0;this.viewers=new Set();this.savedViewers=[];this.viewerChoices=[];this.viewerBusy=false;this.viewerOpen=false;this.viewerNotice='';this.dirty=false;this.saving=false;this.points=[];this.floorIx=0;this.roomIx=0;this.mode='marker';this._editorPreview?.dispose();this._editorPreview=null;this.shadowRoot.replaceChildren()}
 notice(text){const s=this.shadowRoot.getElementById('messages');if(s)s.textContent=text}
 status(text){const node=editDOM('div',{className:'edit',dir:this.lang==='he'?'rtl':'ltr',role:'status'},text);this.shadowRoot.replaceChildren(editDOM('style',{},EDIT_CSS),node)}
 connect(){
  if(!this.config||!this.isConnected)return;
  const h=this._hass,u=h?.user;if(!u?.id||h.connected===false||typeof h.callWS!=='function'){if(this.session)this.clear();this.status(h?.connected===false?this.t.offline:this.t.loading);return}
  if(u.is_admin!==true){if(this.session)this.clear();this.status(this.t.denied);return}
  if(this.session?.id===u.id&&this.session.connection===h.connection)return;
  this.clear();this.session={id:u.id,connection:h.connection};const n=this.seq,home=this.config.home;this.status(this.t.loading);
  Promise.resolve().then(()=>n===this.seq?h.callWS({type:'genie_floorplan/get_editable',home_id:home}):null).then(data=>{
   if(n!==this.seq)return;
   if(data?.home){parseScene(data.home.scene,data.home.assets);this.draft=structuredClone(data.home);for(const k of ['lights','covers','devices','scenes','shutters'])this.draft.bindings[k]??={};}
   else this.draft=blankDraft();this.revision=data?.revision??null;
   this.viewerChoices=Array.isArray(data?.viewer_options)?data.viewer_options.filter(x=>typeof x?.id==='string'&&typeof x?.name==='string').sort((a,b)=>a.name.localeCompare(b.name,this.lang)||a.id.localeCompare(b.id)):[];
   this.savedViewers=Array.isArray(data?.viewer_ids)?[...data.viewer_ids]:[];
   const options=new Set(this.viewerChoices.map(x=>x.id));this.viewers=new Set(this.savedViewers.filter(id=>options.has(id)));this.draw();
  }).catch(e=>{if(n===this.seq)this.status(e?.code==='unauthorized'?this.t.denied:this.t.failed)});
 }
 change(){this.dirty=true;const s=this.shadowRoot.getElementById('draft-flag');if(s)s.textContent=this.t.draft}
 nextId(prefix){const found=new Set(this.draft.scene.floors.flatMap(f=>[f.id,...f.rooms.map(r=>r.id),...(f.shutters||[]).map(s=>s.id)]));let i=1;while(found.has(`${prefix}-${i}`))i++;return `${prefix}-${i}`}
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
  for(const key of ['lights','covers','devices','scenes','shutters'])this.draft.bindings[key]??={};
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
  for(const s of f.shutters||[])delete d.bindings.shutters[s.id];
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
    input.addEventListener('change',()=>{const v=input.valueAsNumber, next={...s,[prop]:v};if(!Number.isFinite(v)||v<Number(input.min)||v>100||next.x+next.width>100.000000001||next.y+next.height>100.000000001){input.value=String(s[prop]);this.notice(t.rectangle);return}s[prop]=v;this.change();this.drawShutterBoxes()});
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
 draw(){
  const root=this.shadowRoot,t=this.t,d=this.draft;const openShutters=new Set([...root.querySelectorAll('[data-edit-shutter][open]')].map(x=>x.dataset.editShutter));this._editorPreview?.dispose();this._editorPreview=null;
  const box=editDOM('section',{className:'edit',dir:this.lang==='he'?'rtl':'ltr',lang:this.lang});
  const header=editDOM('div',{className:'meta'});header.append(editDOM('h2',{},t.title),editDOM('span',{id:'draft-flag',className:'drawing-info'},this.dirty?t.draft:''));box.append(header,editDOM('p',{className:'intro'},t.intro));
  const actions=editDOM('div',{className:'actions-edit'});actions.append(this.button('preview',t.preview,()=>this.showPreview(),{disabled:!d.scene.floors.length}),this.button('save',t.save,()=>this.save(),{disabled:this.saving||this.viewerBusy||!d.scene.floors.length,className:'save'}));box.append(actions,this.packagePanel(),this.viewerPanel());
  const msg=editDOM('p',{id:'messages',className:'messages',role:'status'});box.append(msg);
  const grid=editDOM('div',{className:'edit-grid'}),work=editDOM('div',{className:'work'}),opt=editDOM('div',{className:'options'}),tools=editDOM('div',{className:'tools'}),f=this.floor,r=this.room;
  tools.append(this.choice(t.floor,d.scene.floors.map(x=>x.label),this.floorIx,i=>{this.floorIx=i;this.roomIx=0;this.points=[];this.mode='marker';this.draw()}),this.button('add-floor',t.addFloor,()=>this.addFloor()));work.append(tools);
  if(f){
   opt.append(this.text(t.floorName,f.label,v=>{f.label=v;f.short=v;delete f.labelEn;const selected=this.shadowRoot.querySelector('select[aria-label]')?.selectedOptions[0];if(selected)selected.textContent=v}),this.button('remove-floor',t.removeFloor,()=>this.removeFloor(),{className:'danger'}));const input=editDOM('input',{id:'upload',type:'file',accept:'image/png,image/jpeg,image/webp'});const upload=this.field(t.upload,input);upload.className='upload-control';tools.append(upload);
   input.addEventListener('change',async()=>{const n=this.seq;try{const image=await localRaster(input.files[0]);if(n!==this.seq)return;this.draft.assets[f.image]=image;this.change();this.draw();this.notice(t.imageDone)}catch{if(n===this.seq)this.notice(t.badImage)}});
   if(d.assets[f.image]){
    const roomTools=editDOM('div',{className:'tools'});roomTools.append(this.choice(t.room,f.rooms.map(x=>x.name),this.roomIx,i=>{this.roomIx=i;this.points=[];this.mode='marker';this.draw()}),this.button('add-room',t.addRoom,()=>this.addRoom()));work.append(roomTools);
    if(r){opt.append(this.text(t.roomName,r.name,v=>{r.name=v;delete r.nameEn;const selected=Array.from(this.shadowRoot.querySelectorAll('select[aria-label]')).find(s=>s.getAttribute('aria-label')===t.room)?.selectedOptions[0];if(selected)selected.textContent=v}),this.button('remove-room',t.removeRoom,()=>this.removeRoom(),{className:'danger'}),editDOM('h3',{},t.entities),this.entities(t.lamp,'lights',r.id,['light','switch'],0),this.entities(t.device,'devices',r.id,['climate','media_player','vacuum','camera','lock','sensor','binary_sensor','cover'],12))}
    opt.append(this.entities(t.cover,'covers',f.id,['cover'],0),this.entities(t.scene,'scenes',f.id,['scene'],8),this.shutterPanel(f));
   }
  }
  const map=editDOM('div',{className:'workspace-img'});if(f&&d.assets[f.image]){map.append(editDOM('img',{src:d.assets[f.image],alt:f.label}));if(r)this.drawSurface(map,f,r);const shutterLayer=editSVG('svg',{id:'editor-shutter-boxes',viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':'true'});map.append(shutterLayer)}else map.append(editDOM('span',{},t.building));work.append(map);
  if(r){const row=editDOM('div',{className:'draw-tools'});for(const [mode,label] of [['polygon',t.area],['lightPolygon',t.light],['marker',t.marker]]){
   const b=this.button('mode-'+mode,label,()=>{this.mode=mode;this.points=[];this.cursor=[r.x,r.y];this.draw();this.shadowRoot.getElementById('draw')?.focus()});b.setAttribute('aria-pressed',this.mode===mode);row.append(b)}
   row.append(this.button('undo',t.undo,()=>{this.points.pop();this.updateSurface()}),this.button('apply',t.apply,()=>this.applyShape()));work.append(row,editDOM('p',{id:'drawing-info',className:'drawing-info'}),editDOM('p',{className:'guide'},t.guide));
  }else work.append(editDOM('p',{className:'guide'},t.nothing));
  grid.append(work,opt);box.append(grid);
  root.replaceChildren(editDOM('style',{},EDIT_CSS+VIEW_CSS+PACKAGE_CSS),box);this.updateSurface();this.drawShutterBoxes();for(const el of root.querySelectorAll('[data-edit-shutter]'))el.open=openShutters.has(el.dataset.editShutter);
 }
 drawSurface(map,f,r){const svg=editSVG('svg',{id:'draw',viewBox:'0 0 100 100',preserveAspectRatio:'none',tabindex:0,role:'group','aria-label':this.t.canvas});map.append(svg);
  let pointer=null;const p=e=>{const b=svg.getBoundingClientRect();return [pointClamp((e.clientX-b.left)*100/b.width),pointClamp((e.clientY-b.top)*100/b.height)]};
  const mark=([x,y])=>{r.x=x;r.y=y;this.cursor=[x,y];this.change();this.updateSurface()};
  svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();svg.focus();const xy=p(e);if(this.mode!=='marker'){this.addPoint(xy);return}pointer=e.pointerId;svg.setPointerCapture(pointer);mark(xy)});
  svg.addEventListener('pointermove',e=>{if(pointer===e.pointerId&&this.mode==='marker')mark(p(e))});
  for(const e of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(e,()=>{pointer=null});
  svg.addEventListener('keydown',e=>{const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(delta){e.preventDefault();const next=this.cursor.map((n,i)=>pointClamp(n+delta[i]*(e.shiftKey?5:1)));this.cursor=next;if(this.mode==='marker')mark(next);else this.updateSurface()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.mode==='marker')mark(this.cursor);else this.addPoint(this.cursor)}});
 }
 addPoint(xy){if(this.points.length>=100)return;this.cursor=xy;this.points.push(xy);this.updateSurface()}
 updateSurface(){const root=this.shadowRoot,el=root.getElementById('draw');if(!el||!this.room)return;
  const r=this.room,nodes=[],shape=(pts,fill,stroke,closed=true)=>editSVG(closed?'polygon':'polyline',{points:pts.map(x=>x.join(',')).join(' '),fill,stroke,'stroke-width':.6});
  for(const other of this.floor.rooms){if(other.polygon)nodes.push(shape(other.polygon,'#7aeaff27',other===r?'#7aeaff':'#7aeaff88'))}
  if(r.lightPolygon)nodes.push(shape(r.lightPolygon,'#ffd37855','#ffd078'));
  if(this.points.length){nodes.push(shape(this.points,'none','#fff7d0',false));for(const [x,y] of this.points)nodes.push(editSVG('circle',{cx:x,cy:y,r:1.25,fill:'#fff7d0'}))}
  nodes.push(editSVG('circle',{cx:r.x,cy:r.y,r:2.8,fill:'#bef0f7',stroke:'#14323b','stroke-width':.75}));
  if(this.mode!=='marker')nodes.push(editSVG('circle',{cx:this.cursor[0],cy:this.cursor[1],r:1.3,fill:'none',stroke:'#fff','stroke-width':.5}));
  el.replaceChildren(...nodes);const info=root.getElementById('drawing-info');if(info)info.textContent=`${this.t.sketch}: ${this.points.length} · ${this.cursor.map(x=>x.toFixed(1)).join(', ')}`;
  const undo=root.getElementById('undo'),apply=root.getElementById('apply');if(undo)undo.disabled=!this.points.length;if(apply)apply.disabled=this.mode==='marker'||this.points.length<3;
 }
 applyShape(){if(this.mode==='marker'||this.points.length<3||shapeArea(this.points)<=.5){this.notice(this.t.badShape);return}const r=this.room;r[this.mode]=this.points.map(x=>[...x]);const pts=r.lightPolygon||r.polygon;this.draft.assets[r.maskAsset]=maskFor(pts);if(this.mode==='polygon'){const poly=r.polygon;r.x=pointClamp(poly.reduce((s,p)=>s+p[0],0)/poly.length);r.y=pointClamp(poly.reduce((s,p)=>s+p[1],0)/poly.length)}else{r.fx=pointClamp(pts.reduce((s,p)=>s+p[0],0)/pts.length);r.fy=pointClamp(pts.reduce((s,p)=>s+p[1],0)/pts.length);delete r.fx2;delete r.fy2;delete r.led}this.cursor=[r.x,r.y];this.points=[];this.change();this.updateSurface();this.notice(this.t.shapeDone)}
 package(){return localPackage(structuredClone(this.draft))}
 showPreview(){let p;try{p=this.package()}catch(e){this.notice(e.message==='size'?this.t.tooLarge:this.t.invalid);return}const root=this.shadowRoot,h=editDOM('section',{className:'edit preview-mode',dir:this.lang==='he'?'rtl':'ltr'});h.append(this.button('back',this.t.back,()=>this.draw(),{className:'edit-back'}),editDOM('p',{className:'intro'},this.t.previewNote));const content=editDOM('div',{className:'preview-wrap'});content.innerHTML=STYLES+MARKUP;h.append(content);root.replaceChildren(editDOM('style',{},EDIT_CSS),h);this._editorPreview=mountDashboard(root,{...p,language:this.lang,noticeByLanguage:{he:EDIT_TEXT.he.previewNote,en:EDIT_TEXT.en.previewNote},toolsVisible:false})}
 async save(){
  if(this.saving||this.viewerBusy||!this.session||this._hass?.user?.is_admin!==true||this._hass.connected===false)return;
  let p;try{p=this.package()}catch(e){this.notice(e.message==='size'?this.t.tooLarge:this.t.invalid);return}
  const root=this.shadowRoot,n=this.seq,button=root.getElementById('save');this.saving=true;button.disabled=true;this.notice(this.t.saving);
  try{
   const result=await this._hass.callWS({type:'genie_floorplan/save_home',home_id:this.config.home,revision:this.revision,home:p});
   if(n!==this.seq)return;this.revision=result.revision;this.dirty=JSON.stringify(this.draft)!==JSON.stringify(p);this.saving=false;this.draw();this.notice(this.t.saved);
  }catch(e){if(n===this.seq)this.notice(e?.code==='revision_conflict'?this.t.conflict:e?.code==='home_not_saved'?this.packageText.saveInvalid:this.t.saveError)}
  finally{if(n===this.seq){this.saving=false;const b=root.getElementById('save');if(b)b.disabled=false}}
 }
}
if(!customElements.get('genie-floorplan-editor'))customElements.define('genie-floorplan-editor',GenieFloorplanEditor);
