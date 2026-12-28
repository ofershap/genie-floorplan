const STYLES="<style>\n:host{color-scheme:dark;--ink:#f8f5ea;--muted:#b7c3bc;--base:#13201f;--panel:#1b2b28;--edge:#40534d;--green:#b1d9bd;--warm:#ffe0a5}*{box-sizing:border-box}:host{min-height:100%;background:#101a19}.shell{margin:0;min-height:100dvh;font:15px/1.5 system-ui,Arial,sans-serif;color:var(--ink);background:radial-gradient(ellipse at 66% 29%,#243933,transparent 64%),linear-gradient(150deg,#15211f,#101918 79%)}button,input{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #d6ffd9;outline-offset:3px}button:disabled{cursor:default}a{color:inherit}.shell{max-width:1600px;margin:auto;padding:clamp(14px,2.1vw,34px) clamp(14px,2.9vw,47px) 20px}.header{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:16px}.brand{display:flex;align-items:center;gap:13px}.mark{width:48px;height:48px;display:grid;place-items:center;border:1px solid #718e80;border-radius:14px;color:#e0f8df;background:#2d4a3e;font-size:24px}.mark svg{width:24px;height:24px}.eyebrow{font-size:11px;letter-spacing:.045em;color:#c3dfc9;font-weight:700;margin:0}h1{font-size:clamp(24px,3vw,41px);letter-spacing:-.04em;line-height:1.06;margin:1px 0 0}.network{display:flex;align-items:center;gap:8px;background:#1c302b;border:1px solid #587166;border-radius:999px;padding:7px 10px;font-size:12px;color:#e3f8de;white-space:nowrap}.network i{width:7px;height:7px;border-radius:50%;background:#9ce3a8;box-shadow:0 0 8px #92e69b70}.workspace{display:grid;grid-template-columns:minmax(0,1fr) clamp(205px,22vw,295px);gap:14px;align-items:stretch}.stage{min-width:0;border:1px solid #385149;border-radius:23px;background:#172522;position:relative;overflow:hidden;isolation:isolate;display:flex;flex-direction:column}.stagehead{padding:15px 18px 6px;display:flex;gap:8px;justify-content:space-between;align-items:center}.stagehead strong{font-size:21px;line-height:1.2}.stagehead small{display:block;color:#bfd0c5;font-size:12px}.tabs{display:flex;gap:4px;background:#10201d;border:1px solid #3f5c53;border-radius:13px;padding:4px}.tabs button{min-width:44px;min-height:42px;border:0;border-radius:9px;background:transparent;font-size:13px;color:#c1d2cb;padding:0 9px}.tabs [aria-selected=true]{color:#152620;background:#ddf2df;font-weight:800}.map{width:100%;aspect-ratio:1.55;position:relative;overflow:hidden;background:#15201f;isolation:isolate;display:grid;place-items:center}.artbox{position:relative;width:100%;height:100%}.art{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}.overlay,.zonehits{position:absolute;inset:0;pointer-events:none}.zone{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);pointer-events:auto;white-space:nowrap;display:flex;align-items:center;gap:5px;min-height:44px;padding:0 9px;border:1px solid #b3c3b77c;border-radius:999px;background:#162620f5;color:#fff;box-shadow:0 2px 12px #1019188c;font-size:clamp(10px,1.1vw,14px);font-weight:750}.zone .dot{display:grid;place-items:center;width:20px;height:20px;border-radius:100%;background:#334741;color:#e0eee9;font-size:12px;line-height:1}.zone.on .dot{background:#ffe4ae;color:#2a2014}.zone.unknown .dot{background:#38505c;color:#f1f8fc}.zone.active{outline:2px solid #b7e2bb;outline-offset:2px}.side{border:1px solid #40574e;border-radius:23px;background:linear-gradient(180deg,#233733,#1b2c28);padding:14px;min-width:0}.side h2{margin:2px 0 8px;font-size:20px}.count{font-size:12px;color:#cae2cd;margin:0 0 6px;font-weight:700}.rooms{display:grid;gap:4px}.row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px}.pick{border:0;border-radius:10px;padding:8px;background:transparent;text-align:start;min-height:44px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pick:hover,.pick[aria-current=true]{background:#354b41}.toggle{min-width:63px;min-height:44px;border:1px solid #6a8377;border-radius:11px;background:#192923;color:#d7e4dc;font-size:12px;font-weight:700}.toggle[aria-pressed=true]{color:#372711;background:#ffe1a9;border-color:#ffe1a9}.toggle:disabled{color:#c3d4d0;border-color:#526861;background:#253d38}.detail{margin-top:13px;padding-top:12px;border-top:1px solid #4c6358}.detail h3{font-size:15px;margin:0 0 6px}.detail p{font-size:12px;margin:0;color:#c4d9cf}.swatches{display:flex;gap:6px;margin-top:8px}.swatch{width:44px;height:44px;border-radius:10px;border:1px solid #9bb6a9;background:#19312b;display:grid;place-items:center}.swatch span{background:var(--s);width:18px;height:18px;border-radius:50%}.swatch[aria-pressed=true]{border-color:#e8f9e6;box-shadow:inset 0 0 0 2px #9cd7aa}.coverrow{display:flex;align-items:center;gap:7px}.coverrow input{width:100%;min-width:0;min-height:44px;accent-color:#d8f2d7;direction:ltr}.actions{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 3px 0;color:#b7c9be;font-size:12px}.actions p{margin:0}.quiet{border:1px solid #4d685f;background:#243b34;border-radius:10px;padding:4px 9px;white-space:nowrap;min-height:44px}.control-actions{display:flex;gap:6px}.ann{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%)}.noscript{padding:20px}\n@media(max-width:1000px){.workspace{grid-template-columns:minmax(0,1fr) 205px}.stagehead{padding:11px 12px 4px}.side{padding:11px}.zone{gap:3px;padding:0 6px}.zone .dot{width:17px;height:17px}}\n@media(max-width:730px){.workspace{grid-template-columns:1fr}.shell{padding:14px 10px}.side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:12px}.side header{grid-column:1/3}.detail{margin:0;border-top:0;border-inline-start:1px solid #4c6358;padding:0 10px}.map{aspect-ratio:1.5}.zone{font-size:11px;min-height:44px}.zone .dot{display:none}.brand{gap:8px}.mark{width:40px;height:40px}.header{gap:8px}.network{font-size:10px}.stagehead strong{font-size:17px}.tabs button{padding:0 6px}.actions{align-items:flex-start}.swatches{flex-wrap:wrap}}\n@media(max-width:420px){.side{grid-template-columns:1fr}.side header{grid-column:auto}.detail{border-inline-start:0;border-top:1px solid #4c6358;margin-top:10px;padding:10px 0 0}.tabs button{font-size:12px}.actions{display:block}.control-actions{margin-top:8px}.zone{padding:0 5px}}\n@media(min-width:1001px) and (orientation:landscape){.map{aspect-ratio:auto;height:min(63.5dvh,680px)}.artbox{height:100%;width:min(100%,calc(min(63.5dvh,680px) * 1.5))}.stage{justify-content:center}}\n@media(max-width:900px) and (orientation:portrait){.workspace{grid-template-columns:1fr}.stage{align-self:start}.side{display:grid;grid-template-columns:1fr 1fr;column-gap:18px}.side header{grid-column:1/3}.detail{margin:0;border-top:0;border-inline-start:1px solid #4c6358;padding:0 11px}.map{aspect-ratio:1.5}.zone{font-size:12px}}\n@media(max-width:420px){.side{grid-template-columns:1fr}.side header{grid-column:auto}.detail{border-inline-start:0;border-top:1px solid #4c6358;margin-top:10px;padding:10px 0 0}.zone{font-size:10px}.zone .dot{display:grid;width:12px;height:12px;font-size:8px}.zone{gap:3px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important}}\n\n:host{--ink:#faf7f1;--muted:#d3c9ce;--green:#d5efed;--edge:#686575}:host{background:#19171d}.shell{background:radial-gradient(ellipse at 51% 14%,#302936,#19171d 68%)}.shell{max-width:1530px;padding-top:14px}.header{margin-bottom:10px}.mark{background:#312c38;border-color:#73657b;color:#f5e8ff}.eyebrow{color:#dfd0e4}.network{background:#29242f;border-color:#746a7b;color:#f4edf8}.network i{background:#d0b8e9}.workspace{display:block}.stage{padding:0;background:#171c1e;border-color:#595260;border-radius:20px}.stagehead{padding:12px 16px;position:absolute;z-index:2;top:0;right:0;pointer-events:none;background:linear-gradient(270deg,#18171eea,#18171e00);border-radius:0 0 0 20px}.stagehead small{color:#e4dae9}.tabs{position:absolute;z-index:3;left:12px;top:12px;display:grid;direction:ltr;border-radius:17px;background:#201d28;border-color:#71677b;padding:5px;gap:5px}.tabs button{min-width:44px;height:44px;color:#f3e9f7}.tabs [aria-selected=true]{background:#d8edf3;color:#192331}.map{height:min(65dvh,705px);aspect-ratio:auto;background:#151d1e}.artbox{width:min(100%,calc(min(65dvh,705px) * 1.5));height:100%;mask-image:radial-gradient(ellipse 72% 82% at center,#000 62%,transparent 100%)}.zone{border:0;border-radius:100%;width:44px;height:44px;min-height:44px;padding:0;display:grid;place-items:center;background:transparent;box-shadow:none}.zone .dot{display:grid;width:31px;height:31px;border:1px solid #dccbe9;background:#282430;color:#fff;box-shadow:0 2px 7px #101019;transition:transform .13s}.zone.on .dot{border-color:#ffde9b;background:#ffe3a9;color:#312415}.zone.unknown .dot{border-color:#c9daed;background:#3c4858;color:#fff}.zone.active{outline:none}.zone.active .dot{outline:2px solid #e2f0ff;outline-offset:2px}.zone:hover .dot{transform:scale(1.09)}.zone:focus-visible{outline:3px solid #e2f0ff}.zone .name{position:absolute;top:40px;left:50%;transform:translateX(-50%);padding:1px 7px;border-radius:7px;background:#262230;color:#fff;font-size:11px;display:none;white-space:nowrap}.zone:is(.active,:hover,:focus-visible) .name{display:block}.zone svg{width:16px;height:16px}.zone.on svg path:first-child{fill:currentColor}.side{margin-top:8px;border-radius:16px;background:#29242e;border-color:#696071;display:grid;grid-template-columns:180px 1fr;padding:10px 14px;gap:12px;align-items:center}.side header{grid-column:auto}.side h2{font-size:15px;margin:0}.count{color:#e4d5e9;margin:0}.detail{border:0;padding:0;margin:0;display:flex;align-items:center;gap:16px;flex-wrap:wrap}.detail h3{margin:0}.detail p{color:#e4d5e9}.detail .swatches{margin:0;gap:3px}.swatch,.toggle,.quiet{background:#312b39;border-color:#91849c;color:#f8edf8}.swatch[aria-pressed=true]{box-shadow:inset 0 0 0 2px #d9e8fe}.level{display:flex;align-items:center;gap:6px;font-size:12px}.level input,.coverrow input{min-height:44px;max-width:94px;accent-color:#ebddf4;direction:ltr}.rooms-drawer{grid-column:1/-1}.rooms-drawer summary{min-height:44px;padding-block:8px;cursor:pointer;color:#e5d5ed;font-size:13px}.rooms{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.pick:hover,.pick[aria-current=true]{background:#463952}.actions{color:#e0d4e3}.control-actions{flex-wrap:wrap}.fault{color:#f5e8fb;margin:0;grid-column:1/-1;font-size:13px}.fault:empty{display:none}.cover-control{display:flex;align-items:center;gap:6px}\n@media(max-width:900px) and (orientation:portrait){.map{height:auto;aspect-ratio:1.5}.artbox{width:100%}.side{grid-template-columns:1fr}.detail{gap:9px}}\n@media(max-width:590px){.shell{padding:10px 8px}.stagehead{position:static;background:#23202a;padding:8px 12px}.stagehead small{display:none}.tabs{position:static;display:flex;flex-direction:row-reverse;justify-content:center;padding:3px;border-radius:0;border-inline:0}.tabs button{flex:1;max-width:130px}.stage{display:flex;flex-direction:column}.map{aspect-ratio:1.5;height:auto}.artbox{height:100%;width:100%}.zone .dot{width:26px;height:26px}.zone .name{font-size:10px;top:33px}.side{padding:8px 11px}.detail{gap:6px 12px}.detail h3{min-width:100%}.actions{padding-top:7px}}\n\n.led{position:absolute;inset:0;pointer-events:none}.led svg{width:100%;height:100%;display:block;opacity:var(--strength)}.led path{stroke:var(--led);fill:none;stroke-linecap:round}.led path:nth-child(1){stroke-width:1.12;filter:blur(2.1px)}.led path:nth-child(2){stroke-width:.30;filter:drop-shadow(0 0 4px var(--led))}.led path:nth-child(3){stroke:#fff;stroke-width:.09;opacity:.68}.zone.unknown:disabled .dot{border-style:dashed;background:#594864}.fault-label{font-size:11px;color:#f3e9fe}\n\n/* Phase 2: map-first shell, shared by the offline preview and the generic HA card. */\n:host{--ink:#f4f8fa}:host{background:#152022}.shell{background:radial-gradient(ellipse at 50% 0%,#24343a,#111b1e 64%)}.shell{max-width:1610px;padding:14px clamp(10px,2vw,30px) 12px}.header{margin-bottom:9px}.brand h1{font-size:clamp(22px,3vw,33px)}.eyebrow{color:#bfdce3}.mark{background:#233940;border-color:#65838b;color:#d3f1f6}.control-chip{border:1px solid #668188;background:#203239;border-radius:999px;color:#eff9fb;min-height:44px;padding:0 13px;font-weight:720;font-size:13px}.control-chip[aria-pressed=true]{background:#a8e8e6;color:#142e35;border-color:#a8e8e6}.header-actions,.viewbar,.presets{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.viewbar{justify-content:center;margin:0 0 7px}.viewbar .control-chip{min-height:44px}.stage{border-color:#4c626b;background:#141d1e}.stagehead{display:none}.map{height:min(63dvh,730px);margin:0}.artbox{width:min(100%,calc(min(63dvh,730px) * 1.5))}.tabs{top:50%;transform:translateY(-50%);left:12px;max-height:calc(100% - 20px);overflow:auto;padding:5px;border:1px solid #627b85;background:#1b2a30;border-radius:999px;scrollbar-width:thin}.tabs button{border-radius:50%;height:44px;width:44px;padding:0;color:#eaf5f8;font-size:16px}.tabs [aria-selected=true]{background:#244453;color:#e9faff;box-shadow:inset 0 0 0 2px #71dff7}.map-name{font-size:13px;font-weight:740;white-space:nowrap;color:#dfedf0}.bar{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;margin:10px 0}.side{background:#1a292e;border-color:#56727a}.count,.detail p,.rooms-drawer summary,.actions{color:#daeaed}.quiet,.swatch,.toggle{background:#243940;border-color:#6d898f;color:#eef8fa}.control-chip:focus-visible,.zone:focus-visible{outline-color:#a2ebf5}.shell[data-mode=overview] .detail{display:none}.shell[data-mode=overview] .side{grid-template-columns:1fr}.shell[data-mode=overview] .rooms-drawer{grid-column:auto}.bar[hidden],.presets[hidden],.actions[hidden]{display:none}.actions{padding-top:5px}.zone .name{z-index:2}.fault{color:#ffd4d4}.network{color:#d8e8ed;background:#1a2a31;border-color:#58767f}.network i{background:#aadddf}.map-name{direction:inherit}\n@media(max-width:900px) and (orientation:portrait){.map{height:auto;aspect-ratio:1.5}.artbox{width:100%}.side{grid-template-columns:1fr}}\n@media(max-width:590px){.header{margin-bottom:7px}.header-actions{gap:4px;justify-content:end}.control-chip{font-size:12px;padding:0 8px}.header .network{display:none}.stage{overflow:hidden}.tabs{position:static;transform:none;border-radius:0;display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:flex-start;overscroll-behavior-inline:contain;padding:5px 7px;border:0;border-bottom:1px solid #526a71;max-height:none;direction:inherit;background:#17292e}.tabs button{flex:0 0 44px;height:44px;min-width:44px}.artbox{width:100%;height:100%}.map{height:auto;aspect-ratio:1.5}.bar{margin:6px 0;gap:5px}.side{margin-top:4px}.detail h3{min-width:100%}.actions{font-size:11px}.shell{padding-inline:8px}}\n\n.floor-actions{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:4px 12px;flex-wrap:wrap}.floor-actions .bar{margin:0}.floor-actions .rooms-drawer[open]{flex:1 1 100%}.floor-actions .rooms-drawer[open]+.bar{margin-inline:auto}.shell:not([data-mode=overview]) .floor-actions{align-self:start}\n@media(max-width:590px){.floor-actions .rooms-drawer{flex:1 1 100%}.floor-actions .bar{margin-inline:auto}}\n\n.aux-devices{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;margin-top:1px}.aux-title{font-size:12px;font-weight:700}.aux-devices .quiet,.device-reading{font-size:12px;white-space:normal;text-align:start}.aux-devices bdi{display:inline-block;color:#c5dbe2;margin-inline-start:3px;font-weight:500}.device-reading{padding:6px 9px;border:1px solid #6d898f;border-radius:10px}.aux-devices button:disabled,#ha-scenes button:disabled{border-style:dashed;opacity:.76}.control-chip:disabled{opacity:.72}#ha-scenes{margin-inline-start:auto}#room-devices{grid-column:1/-1}#room-devices[hidden]{display:none}.zone.unbound:disabled .dot{opacity:.62}.zone.unbound[data-pick] .dot{border-color:#a3c5ce;background:#2a4751;font-size:22px}.zone.unknown[data-pick] .dot{border-style:dashed;background:#594864}\n.shutter-art{position:absolute;inset:0;pointer-events:none;overflow:hidden;direction:ltr}.shutter-window{position:absolute;left:var(--sx);top:var(--sy);width:var(--sw);height:var(--sh);background:#99eef83b;border:1px solid #95ced5a6;border-radius:2px;overflow:hidden}.shutter-window span{display:block;width:100%;height:100%;transform:scaleY(var(--closure));transform-origin:top;transition:transform .36s ease;background:repeating-linear-gradient(#29353b 0 3px,#6c8790 3px 4px)}.shutter-window[data-known=false]{border-style:dashed;background:#0c20252f}.shutter-window[data-known=false] span{visibility:hidden}.shutter-controls{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:6px}.shutter-controls[hidden]{display:none}.shutter-row{display:flex;align-items:center;flex-wrap:wrap;gap:5px 8px;padding:5px 8px;border:1px solid #66818a;border-radius:10px}.shutter-row strong{flex:1 1 90px;font-size:13px;overflow-wrap:anywhere}.shutter-row button{min-height:44px}.shutter-row input{width:90px;max-width:35%;direction:ltr}.shutter-row output{font-size:12px;color:#d2e7eb;min-width:2.5em;text-align:center}@media(max-width:590px){.shutter-row{gap:4px 6px}.shutter-row strong{flex:1 1 65px}.shutter-row input{width:64px;max-width:24%}.shutter-row button{padding-inline:8px}}.shutter-row small{color:#d2e7eb}.shutter-row :focus-visible{outline:2px solid #c4f8ff;outline-offset:2px}@media(prefers-reduced-motion:reduce){.shutter-window span{transition:none}}\n/* The fictional demo uses the same neutral light states as the card. */\n.map,.stage{background:transparent}.artbox{mask-image:none}\n:host{--genie-lit-glyph:#251b08;--genie-lit-disc:#ffe4a7;--genie-lit-edge:#fff4d7}\n.gc-light{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gc-light{-webkit-mask:var(--gc-mask) center / 100% 100%;mask:var(--gc-mask) center / 100% 100%}.gc-light i{position:absolute;inset:0;opacity:0;pointer-events:none}.gc-light i:first-child{background:#000}.gc-light i:last-child{background:var(--gc-tint,transparent)}.gc-light[data-light-state=off] i:first-child{opacity:.50}.gc-light[data-tint=on] i:last-child{opacity:.085}\n@media(prefers-reduced-motion:no-preference){.gc-light i{transition:opacity 350ms ease}}\n[data-genie-dim]{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n[data-shadow-ready]>.gc-light>i:first-child{visibility:hidden}\n\n:host{display:block;isolation:isolate}.shell{min-height:0;border-radius:18px}.map{height:auto;aspect-ratio:1.8;max-height:60dvh}.artbox{height:100%;width:min(83.4%,90dvh,900px)}@media(max-width:590px){.map{aspect-ratio:1.5;max-height:none}.artbox{width:100%}}</style>";
const MARKUP="<main class=\"shell\" data-mode=\"detail\"><header class=\"header\"><div class=\"brand\"><span class=\"mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M3 10 12 3l9 7v10H3zM9 20v-7h6v7\"/></svg></span><div><p class=\"eyebrow\" id=\"eyebrow\"></p><h1 id=\"title\"></h1></div></div><div class=\"header-actions\"><span class=\"network\"><i></i><span id=\"status\"></span></span><button class=\"control-chip\" id=\"language\" type=\"button\"></button></div></header>\n<div class=\"viewbar\" role=\"group\" id=\"views\"><button class=\"control-chip\" id=\"view-overview\" type=\"button\" data-view=\"overview\"></button><button class=\"control-chip\" id=\"view-detail\" type=\"button\" data-view=\"detail\"></button><span class=\"map-name\" id=\"floor-name\"></span></div>\n<div class=\"workspace\"><section class=\"stage\" id=\"stage\"><div id=\"tabs\" class=\"tabs\" role=\"tablist\" aria-orientation=\"vertical\"></div><div id=\"map\" class=\"map\" role=\"tabpanel\" tabindex=\"0\"><div class=\"artbox\"><img class=\"art\" id=\"art\" alt=\"\"><div id=\"overlay\" class=\"overlay\" aria-hidden=\"true\"></div><div id=\"shutter-art\" class=\"shutter-art\" aria-hidden=\"true\"></div><div id=\"zonehits\" class=\"zonehits\"></div></div></div></section><aside class=\"side\" id=\"side\"><header><p class=\"count\" id=\"count\"></p><h2 id=\"side-title\"></h2></header><div id=\"detail\" class=\"detail\"></div><p class=\"fault\" id=\"fault\" role=\"status\"></p><div class=\"floor-actions\"><details class=\"rooms-drawer\" id=\"drawer\"><summary id=\"drawer-title\"></summary><div id=\"rooms\" class=\"rooms\"></div></details><div class=\"bar\" id=\"preset-bar\"><div class=\"presets\" role=\"group\" id=\"presets\"><button class=\"control-chip\" id=\"scene-on\" type=\"button\" data-preset=\"on\"></button><button class=\"control-chip\" id=\"scene-evening\" type=\"button\" data-preset=\"evening\"></button><button class=\"control-chip\" id=\"scene-off\" type=\"button\" data-preset=\"off\"></button></div></div><div id=\"ha-scenes\" class=\"presets\" role=\"group\" hidden></div></div><div id=\"shutter-controls\" class=\"shutter-controls\" role=\"group\" hidden></div><div id=\"room-devices\" hidden></div></aside></div>\n<footer class=\"actions\" id=\"demo-actions\"><p id=\"disclaimer\"></p><div class=\"control-actions\"><button class=\"quiet\" id=\"unavailable\" type=\"button\"></button><button class=\"quiet\" id=\"reset\" type=\"button\"></button></div></footer><div class=\"ann\" id=\"ann\" role=\"status\" aria-live=\"polite\"></div><noscript><p class=\"noscript\">JavaScript is needed for the interactive preview.</p></noscript></main>";
const GENIE_COMPACT_STYLES="<style>:host{display:block;isolation:isolate;container-type:inline-size}\n.gc,.gc *,.gc *::before,.gc *::after{box-sizing:border-box}\n.gc{--gc-base:#17181b;--gc-ink:#f5f4ef;--gc-dim:#d2d0ca;--gc-line:#fff3;--gc-surface:#292b2dcc;--gc-focus:#e9e4c7;--gc-rail:44px;position:relative;isolation:isolate;display:grid;grid-template-rows:auto minmax(0,1fr) auto;min-width:0;min-height:210px;height:var(--genie-card-height,calc(100dvh - 86px));overflow:hidden;border-radius:16px;background:var(--gc-base);color:var(--gc-ink);font:14px/1.35 system-ui,sans-serif;color-scheme:dark}\n.gc button{font:inherit;color:inherit;border:0;background:transparent;cursor:pointer}\n.gc button:disabled{cursor:default;opacity:.59}\n.gc button:focus-visible,.gc input:focus-visible{outline:2px solid var(--gc-focus);outline-offset:-3px}\n.gc [hidden]{display:none!important}\n.gc-top,.gc-bottom{z-index:2;min-width:0;min-height:44px;display:flex;align-items:center;gap:12px;padding-inline:10px;background:var(--gc-surface);backdrop-filter:blur(15px) saturate(130%);border-block-end:1px solid var(--gc-line)}\n.gc-identity,.gc-live,.gc-categories,.gc-count,.gc-network{display:flex;align-items:center;gap:9px;min-width:0;white-space:nowrap}\n.gc-identity{flex:1 1 auto}.gc-identity strong{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gc-identity span,.gc-count,.gc-network{font-size:12px;color:var(--gc-dim)}\n.gc-identity time,.gc-count bdi{font-variant-numeric:tabular-nums;direction:ltr}\n.gc-live{gap:9px}.gc-count{gap:3px}.gc-count svg{width:15px;height:15px}.gc-network{gap:5px}.gc-network i{width:7px;height:7px;border-radius:50%;background:#efaa79}.gc-network.up i{background:#a5d4b4;box-shadow:0 0 7px #a5d4b450}\n.gc .gc-choice{font-size:12px;padding:5px 8px;min-height:32px;white-space:nowrap;border-radius:8px}.gc .gc-choice[aria-pressed=true]{border:1px solid var(--gc-line);background:#fff2}\n.gc .gc-more,.gc-floors button,.gc-panel header button{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px}\n.gc .gc-more:hover,.gc-floors button:hover,.gc button:not(:disabled).gc-choice:hover{background:#fff2}\n.gc-stage{display:grid;place-items:center;min-width:0;min-height:0;position:relative;overflow:hidden;background:#131517}\n.gc-plane{position:relative;direction:ltr;width:0;height:0;isolation:isolate}\n.gc-plane img,.gc-lights,.gc-shutters,.gc-targets,.gc-light,.gc-led{position:absolute;inset:0;width:100%;height:100%}\n.gc-plane img{object-fit:contain;display:block}.gc-lights,.gc-shutters,.gc-targets{pointer-events:none}\n.gc-marker[data-tap-light]{touch-action:pan-y;user-select:none;-webkit-touch-callout:none}.gc-marker[data-tap-light][aria-disabled=true]{cursor:default}\n.gc-led{overflow:visible}.gc-led path{fill:none;stroke-width:1.3;filter:drop-shadow(0 0 2px #fff7)}\n.gc-slat{position:absolute;left:var(--gx);top:var(--gy);border:1px solid #c7e9ed91;border-radius:2px;overflow:hidden;background:#afe0e81a}\n.gc-slat::after{content:'';display:block;height:100%;transform:scaleY(var(--gc-closure));transform-origin:top;background:repeating-linear-gradient(#272c30 0 3px,#819192 3px 4px)}\n.gc-slat[data-known=false]{border-style:dashed;opacity:.6}\n.gc .gc-marker{position:absolute;left:var(--gx);top:var(--gy);width:44px;height:44px;padding:0;display:grid;place-items:center;transform:translate(-50%,-50%);pointer-events:auto;border-radius:50%;background:none;filter:drop-shadow(0 2px 3px #000a)}\n.gc .gc-marker::before{content:'';display:block;position:absolute;inset:6px;border:1px solid #f6f5ea9e;border-radius:50%;background:#22252de8;z-index:-1}\n.gc .gc-marker:hover::before,.gc .gc-marker:focus-visible::before{border-color:white;background:#45474c}\n.gc .gc-marker.is-on{color:#211b0c}.gc .gc-marker.is-on::before{border-color:#ffe1a0;background:#ffe0a0}.gc .gc-marker.is-open::before{border-color:#bfe1d4;background:#435c55}.gc .gc-marker.is-unavailable::before{border-style:dashed;background:#2f3034;color:#9b9b9b}\n.gc-floors{direction:ltr;position:absolute;left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 12px);display:flex;flex-direction:column;gap:2px;overflow:auto;scrollbar-width:thin;border-radius:13px;padding:3px;background:#2023269e;backdrop-filter:blur(12px);border:1px solid var(--gc-line)}\n.gc-floors button[aria-current=true]{background:#f2f0e7e8;color:#22251f;font-weight:730}\n.gc-bottom{border-block-end:0;border-block-start:1px solid var(--gc-line);justify-content:center;overflow:hidden;gap:4px;padding-inline:6px}\n.gc-bottom button{flex:0 1 auto;max-inline-size:16ch;min-inline-size:44px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;padding-inline:8px}\n.gc-bottom button:hover:not(:disabled),.gc-bottom button:focus-visible{background:#80808026;border-radius:8px}\n.gc-bottom button bdi{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gc-bottom svg,.gc-shortcut-list svg{width:15px;height:15px;flex:none}\n.gc .gc-shortcut-list button{justify-content:flex-start}.gc-shortcut-list bdi{overflow-wrap:anywhere}\n.gc-bottom .gc-more-actions{display:none;flex:0 0 44px}.gc-bottom .gc-more-actions svg{width:19px;height:19px}\n.gc-count[data-lit] svg{color:#ffd34e;filter:drop-shadow(0 0 1px #161409) drop-shadow(0 0 1px #161409)}\n@container(max-width:820px){.gc-bottom[data-count=\"6\"] .gc-more-actions,.gc-bottom[data-count=\"7\"] .gc-more-actions,.gc-bottom[data-count=\"8\"] .gc-more-actions{display:flex}.gc-bottom button[data-scene]:nth-child(n+6){display:none}}\n@container(max-width:540px){.gc-bottom button[data-scene]{flex:1 1 0;max-inline-size:16ch}.gc-bottom:not([data-count=\"3\"]) .gc-more-actions{display:flex}.gc-bottom button[data-scene]:nth-child(n+4){display:none}}\n@container(max-width:350px){.gc-count[data-count=shade] svg{width:13px;height:13px}.gc-bottom{gap:1px}.gc-bottom button{padding-inline:6px}.gc-bottom[data-count=\"3\"] .gc-more-actions{display:flex}.gc-bottom button[data-scene]:nth-child(n+3){display:none}}\n.gc-dialog{width:min(388px,calc(100% - 28px));max-height:min(74dvh,550px);padding:0;overflow:auto;border:1px solid #ffffff4a;border-radius:19px;background:#222429ef;color:var(--gc-ink);box-shadow:0 18px 75px #0007;backdrop-filter:blur(24px) saturate(135%)}\n.gc-dialog::backdrop{background:#0e10124d;backdrop-filter:blur(2px)}.gc-panel{padding:10px 14px 14px}.gc-panel header{display:flex;align-items:center;justify-content:space-between;gap:7px}.gc-panel h2{margin:0;font-size:19px;overflow-wrap:anywhere}.gc-panel h3{margin:14px 0 4px;font-size:13px;color:var(--gc-dim)}.gc-panel p{margin:6px 0 10px}.gc-panel .gc-hint,.gc-menu-clock{color:var(--gc-dim);font-size:13px}.gc-menu-categories,.gc-controls{display:flex;flex-wrap:wrap;gap:7px}\n.gc-controls button,.gc-rows button{min-height:44px;border:1px solid var(--gc-line);border-radius:9px;padding:7px 12px;text-align:start;background:#ffffff0c}.gc-rows{display:grid;gap:5px}.gc-rows button,.gc-rows p{display:flex;align-items:center;justify-content:space-between;gap:10px;overflow-wrap:anywhere}.gc-rows bdi{color:var(--gc-dim)}.gc-panel .gc-color{border-inline-start:4px solid var(--gc-swatch)}.gc-panel .gc-color[aria-pressed=true]{background:#fff3}\n.gc-slider{display:grid;grid-template-columns:auto minmax(0,1fr) 35px;align-items:center;gap:8px;margin:7px 0;min-height:44px}.gc-slider input{width:100%;direction:ltr;accent-color:#d4e4d3}.gc-slider output{direction:ltr;text-align:end;font-variant-numeric:tabular-nums}.gc-status:empty{display:none}.gc-status{position:fixed;z-index:9;inset-inline:20px;bottom:20px;margin:0 auto;width:max-content;max-width:80%;padding:10px 16px;border-radius:10px;background:#272a2c}\n@container (max-width:720px){.gc-identity #gc-greeting,.gc-categories{display:none}.gc-top{gap:7px;padding-inline:7px}}\n@container (max-width:390px){.gc-identity{gap:5px}.gc-identity #gc-day,.gc-network span{display:none}.gc-top{padding-inline:5px}.gc .gc-marker::before{inset:9px}.gc .gc-marker svg{width:14px;height:14px}.gc-floors{left:3px}.gc-live{gap:6px}}\n@media(max-width:540px) and (orientation:portrait){.gc{height:var(--genie-card-height,auto);max-height:calc(100dvh - 80px);border-radius:13px}.gc-stage{width:100%;aspect-ratio:var(--gc-image-ratio,1.5);max-height:calc(100dvh - 171px)}.gc-floors{gap:1px}}\n@media(prefers-reduced-motion:no-preference){.gc-slat::after{transition:transform .26s ease}.gc-choice,.gc-marker::before{transition:background .15s ease}}\n.gc-floors{transform:none}.gc-floors .gc-rail-menu,.gc-compact-rail [data-floor]{display:none}.gc-floors.gc-compact-rail .gc-rail-menu{display:flex;align-items:center;justify-content:center;gap:2px;background:#f7f2dc29}.gc-rail-menu svg{width:16px;height:16px}.gc-rail-menu bdi{font-size:11px}.gc-rows button[aria-current=true]{border-color:#f9f6e090;background:#fff2}\n\n/* The floor image is the only artwork; the host supplies the surrounding surface. */\n.gc{--gc-ink:var(--primary-text-color,var(--ha-color-text-primary,#232628));--gc-dim:var(--secondary-text-color,var(--ha-color-text-secondary,#545b60));--gc-line:var(--divider-color,var(--ha-color-border-neutral-quiet,#8d95936a));--gc-focus:var(--ha-color-focus,var(--primary-color,#146fb5));--gc-local:var(--card-background-color,var(--ha-color-fill-neutral-quiet-resting,#f6f7f8));--gc-selected:var(--ha-color-fill-primary-quiet-resting,color-mix(in srgb,var(--primary-color,#146fb5) 18%,var(--gc-local)));background:transparent;color-scheme:light dark}\n.gc-stage{background:transparent}.gc-top,.gc-bottom{background:transparent;backdrop-filter:none;box-shadow:none}\n.gc .gc-choice[aria-pressed=true],.gc-floors button[aria-current=true],.gc-rows button[aria-current=true]{background:var(--gc-selected);color:var(--gc-ink);border-color:var(--gc-line);font-weight:740}\n.gc-floors,.gc-floors.gc-compact-rail .gc-rail-menu{background:var(--gc-local);box-shadow:0 3px 10px #0003}\n.gc .gc-marker{color:#fff}.gc .gc-marker::before{background:#24282de8;border-color:#fff9;box-shadow:0 1px 5px #0008}.gc .gc-marker:hover::before,.gc .gc-marker:focus-visible::before{background:#34383f}.gc .gc-marker.is-on{color:var(--genie-lit-glyph)}.gc .gc-marker.is-on::before{background:var(--genie-lit-disc);border-color:var(--genie-lit-edge)}.gc .gc-marker.is-open::before{border:2px solid #f9f9f8}.gc .gc-marker.is-unavailable::before{border-style:dashed;background:#42474b}.gc .gc-marker:focus-visible{outline-color:#fff;filter:drop-shadow(0 0 3px #000)}\n.gc-dialog{background:var(--gc-local);color:var(--gc-ink);border-color:var(--gc-line);backdrop-filter:none}.gc-dialog::backdrop{background:#1116;backdrop-filter:none}.gc-controls button,.gc-rows button{background:transparent;border-color:var(--gc-line)}.gc-controls button:hover,.gc-rows button:hover,.gc .gc-more:hover,.gc-floors button:hover,.gc button:not(:disabled).gc-choice:hover{background:var(--gc-selected)}\n.gc-status{color:var(--gc-ink);background:var(--gc-local);border:1px solid var(--gc-line)}.gc-dialog .gc-cover-actions button{color:var(--gc-ink);border-color:var(--gc-line);background:transparent;box-shadow:none}.gc-dialog .gc-cover-actions button:hover{background:var(--gc-selected)}.gc .gc-cover-position{background:transparent;border-color:var(--gc-line);box-shadow:none}.gc .gc-cover-window{background:var(--gc-local);box-shadow:inset 0 0 0 1px var(--gc-line)}.gc .gc-cover-window:has(input:focus-visible){outline-color:var(--gc-focus)}\n@container(max-width:720px){.gc-identity{display:grid;grid-template-columns:minmax(0,max-content) auto minmax(0,1fr);grid-template-rows:16px 14px;column-gap:5px;row-gap:0;align-items:center}.gc-identity strong{grid-area:1/1/2/3;font-size:13px}.gc-identity time{grid-area:1/3;font-size:13px;justify-self:start}.gc-identity #gc-greeting{display:block;grid-area:2/1;font-size:10px}.gc-identity #gc-day{display:block;grid-area:2/2/3/4;font-size:10px}.gc-identity #gc-day::before{content:'·';margin-inline-end:5px}}\n\n/* Shutter position follows the real opening: glass revealed under a descending blind. */\n.gc-cover-position{display:grid;grid-template-columns:minmax(0,1fr) minmax(86px,127px);align-items:center;gap:16px;padding:10px 12px;border:1px solid #d4e2db43;border-radius:14px;background:linear-gradient(140deg,#111b19a8,#19272340);box-shadow:inset 0 1px 0 #fff1}\n.gc-cover-readout{display:grid;gap:4px;justify-items:start;color:var(--gc-dim)}.gc-cover-readout>span,.gc-cover-readout>small{font-size:12px}.gc-cover-readout output{font-variant-numeric:tabular-nums;direction:ltr;line-height:1.03;font-size:clamp(32px,7.5vw,43px);font-weight:730;letter-spacing:-.06em;color:var(--gc-ink)}\n.gc-panel .gc-cover-state{margin:1px 0 10px;font-size:13px;color:var(--gc-dim)}\n.gc-cover-window{position:relative;min-inline-size:44px;block-size:111px;border-radius:10px;background:linear-gradient(145deg,#edf7ee40,#a8c4b01f 50%,#eef9ec3d);box-shadow:0 7px 16px #0004,inset 0 0 0 1px #e2f1e586;overflow:hidden}\n.gc-cover-glass{position:absolute;inset:6px;border-radius:6px;background:linear-gradient(145deg,#6a9892 0%,#cfe0c633 42%,transparent 43% 65%,#f1fae327 66%),linear-gradient(160deg,#36606a,#7eaa9c 55%,#c4caa1);overflow:hidden;box-shadow:inset 0 2px 8px #172a2980}\n.gc-cover-glass::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(50% - 1px),#f2f7e63d calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px));pointer-events:none}\n.gc-cover-curtain{position:absolute;inset:0 0 auto;height:var(--gc-closed);background:repeating-linear-gradient(0deg,#435e57 0px,#6f8b7e 5px,#d8e7d268 6px,#1a383078 7px,transparent 8px),linear-gradient(105deg,#45645b,#7d978a);box-shadow:0 2px 6px #132e2ba6}\n.gc-cover-handle{position:absolute;left:50%;top:clamp(3px,var(--gc-closed),calc(100% - 3px));width:33%;height:5px;transform:translate(-50%,-50%);border-radius:99px;background:#fffbe7;box-shadow:0 1px 5px #102a2680;pointer-events:none}\n.gc-cover-window input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;writing-mode:vertical-lr;direction:rtl;cursor:ns-resize;touch-action:none}\n.gc-cover-window:has(input:focus-visible){outline:2px solid #fff0c7;outline-offset:2px}.gc-cover-window:has(input:hover) .gc-cover-handle{background:#fff;box-shadow:0 0 8px #e4ffdf}\n.gc-cover-actions{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-block-start:10px}.gc-cover-actions button{min-height:50px;display:grid;place-items:center;border:1px solid #dcebdd72;border-radius:12px;background:linear-gradient(160deg,#edf9e632,#edf9e610);box-shadow:inset 0 1px 0 #fff3;color:#f7faf4}.gc-cover-actions button:hover{background:#f5fff242}.gc-cover-actions svg{width:23px;height:23px;stroke-width:2}\n@media(max-width:360px){.gc-cover-position{gap:9px;padding-inline:9px}.gc-cover-window{block-size:95px}}\n.gc-shade-line{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.gc-shade-line line{stroke-linecap:round}.gc-shade-base{stroke:#c6f6e4ab;stroke-width:6}.gc-shade-fill{stroke:#233333;stroke-width:4}.gc-shade-line[data-known=false] .gc-shade-base{stroke-dasharray:3 4;opacity:.6}.gc-fan-effect{position:absolute;left:var(--gx);top:var(--gy);transform:translate(-50%,-50%);pointer-events:none}.gc-fan-effect{width:34px;height:34px;display:grid;place-items:center;color:#b9f9e8;background:#163132bc;border-radius:50%;box-shadow:0 0 0 1px #a3f3df6b}.gc-fan-effect svg{width:23px;height:23px}@media(prefers-reduced-motion:no-preference){.gc-fan-effect svg{animation:gc-spin 1.5s linear infinite}@keyframes gc-spin{to{transform:rotate(360deg)}}}\n/* Match the lighter editor markers without moving or shrinking the tap targets. */\n.gc .gc-marker::before,.gc .gc-marker>svg{transform:scale(var(--gc-marker-scale,.9))}\n.gc .gc-fan-badge{position:absolute;top:3px;right:3px;display:grid;place-items:center;width:14px;height:14px;box-sizing:border-box;border-radius:50%;background:var(--genie-lit-disc);color:var(--genie-lit-glyph);border:1px solid var(--genie-lit-glyph);pointer-events:none}\n.gc .gc-fan-badge svg{width:10px;height:10px}\n@media(prefers-reduced-motion:no-preference){\n  .gc .gc-marker.is-spinning-fan>svg{animation:gc-spin-marker 1.5s linear infinite}\n  .gc .gc-fan-badge svg{animation:gc-spin 1.5s linear infinite}\n  @keyframes gc-spin-marker{from{transform:scale(var(--gc-marker-scale,.9)) rotate(0turn)}to{transform:scale(var(--gc-marker-scale,.9)) rotate(1turn)}}\n}\n/* Wall and expanded layouts use real available dimensions. The image plane stays put when bars fade. */\n.gc[data-gc-wall],.gc[data-gc-view=native],.gc[data-gc-view=viewport]{height:var(--genie-wall-height,var(--gc-available-height,100dvh));max-height:none;min-height:0;width:100%;border:0;border-radius:0;grid-template-rows:minmax(0,1fr);background:#131517;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}\n.gc[data-gc-view=native],.gc[data-gc-view=viewport]{width:100%;height:100%;max-width:none;max-height:none}\n.gc[data-gc-wall] .gc-stage,.gc[data-gc-view=native] .gc-stage,.gc[data-gc-view=viewport] .gc-stage{grid-area:1/1;align-self:stretch;aspect-ratio:auto;max-height:none}\n.gc[data-gc-wall] .gc-top,.gc[data-gc-wall] .gc-bottom,.gc[data-gc-view=native] .gc-top,.gc[data-gc-view=native] .gc-bottom,.gc[data-gc-view=viewport] .gc-top,.gc[data-gc-view=viewport] .gc-bottom{grid-area:1/1;align-self:start;position:relative;background:rgb(23 24 27 / calc(.87 * var(--gc-toolbar-opacity,1)));border-color:rgb(255 255 255 / calc(.14 * var(--gc-toolbar-opacity,1)))}\n.gc[data-gc-wall] .gc-bottom,.gc[data-gc-view=native] .gc-bottom,.gc[data-gc-view=viewport] .gc-bottom{align-self:end}\n.gc[data-gc-faded] .gc-top,.gc[data-gc-faded] .gc-bottom{background:rgb(23 24 27 / calc(.87 * var(--gc-toolbar-opacity)));border-color:rgb(255 255 255 / calc(.14 * var(--gc-toolbar-opacity)));text-shadow:0 1px 3px #080909,0 1px 5px #080909}\n.gc[data-gc-wall] .gc-floors,.gc[data-gc-view=native] .gc-floors,.gc[data-gc-view=viewport] .gc-floors{background:#22282c83;z-index:3}\n.gc[data-gc-idle] .gc-top,.gc[data-gc-idle] .gc-bottom{opacity:0;visibility:hidden;pointer-events:none}\n@media(prefers-reduced-motion:no-preference){.gc-top,.gc-bottom{transition:opacity 200ms ease,visibility 200ms}.gc[data-gc-idle] .gc-top,.gc[data-gc-idle] .gc-bottom{transition:opacity 200ms ease,visibility 0s 200ms}}\n#gc-viewport{position:fixed;inset:0;padding:0;margin:0;border:0;width:100%;height:100dvh;max-width:none;max-height:none;overflow:hidden;background:#131517;color-scheme:dark;overscroll-behavior:contain}\n#gc-viewport::backdrop{background:#131517}\n.gc-display-settings{display:grid;gap:7px}.gc-display-settings label{min-height:44px;padding:4px 5px;display:flex;gap:8px;align-items:center;justify-content:space-between}.gc-display-settings label:has([type=checkbox]){justify-content:start}.gc-display-settings input{accent-color:#d4e4d3}.gc-display-settings input[type=checkbox]{width:22px;height:22px;margin:0}.gc-display-settings input[type=range]{min-width:48px;flex:1;max-width:115px}.gc-display-settings input[type=number]{width:65px;min-height:35px}.gc-display-settings p{color:var(--gc-dim);font-size:12px}.gc-display-settings button{min-height:44px;border:1px solid var(--gc-line);border-radius:9px;background:#ffffff0c}\n/* The expanded canvas always has a dark backdrop, independent of the HA theme. */\n.gc:is([data-gc-wall],[data-gc-view=native],[data-gc-view=viewport]) :is(.gc-top,.gc-bottom,.gc-floors),.gc[data-gc-faded] :is(.gc-top,.gc-bottom){--gc-ink:#f6f8f7;--gc-dim:#d6dfdc;--gc-focus:#fff;--gc-line:#ffffff40;--gc-selected:#3a4b50;color:var(--gc-ink)}\n.gc:is([data-gc-wall],[data-gc-view=native],[data-gc-view=viewport]) .gc-floors button[aria-current=true]{background:#d9e9e5;color:#182823}\n.gc:is([data-gc-wall],[data-gc-view=native],[data-gc-view=viewport]) .gc-floors .gc-rail-menu{background:#26363bef}\n@media (max-height:500px) and (orientation:landscape){.gc-dialog:has(.gc-display-settings){width:min(570px,calc(100% - 24px));max-height:calc(100dvh - 24px)}.gc-display-settings{grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 12px}.gc-display-settings>p{margin:2px 0;line-height:1.3}.gc-display-settings>button{grid-column:1/-1}}\n/* Keep the divider inside the button so overflow counts and tap targets stay intact. */\n.gc :is(.gc-bottom,.gc-shortcut-list) [data-icon=sun] svg{color:#ffce54;filter:drop-shadow(0 0 1px #624207)}\n.gc :is(.gc-bottom,.gc-shortcut-list) [data-icon=moon] svg{color:#a6ceff;filter:drop-shadow(0 0 1px #152f55)}\n.gc-bottom :is([data-group=day]+[data-group=shade],[data-group=shade]+[data-group=day]){position:relative}\n.gc-bottom :is([data-group=day]+[data-group=shade],[data-group=shade]+[data-group=day])::before{content:\"\";position:absolute;inset-inline-start:-2px;inset-block:28%;border-inline-start:1px solid currentColor;opacity:.32;pointer-events:none}\n\n/* The anchor is a percentage of the artwork, independent of viewport letterboxing. */\n#gc-player{--nw:min(96%,clamp(248px,25%,350px));--nh:58px;position:absolute;z-index:6;direction:ltr;width:var(--nw);top:clamp(var(--nh),var(--ny),100% - var(--nh));left:clamp(var(--nw)/2,var(--nx),100% - var(--nw)/2);transform:translate(-50%,-50%);color:#f4f7fa;border:1px solid #ffffff24;border-radius:17px;overflow:hidden;background:linear-gradient(115deg,#293640f5,#16191ef2);box-shadow:0 5px 20px #0004;backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px);font:14px/1.25 system-ui,sans-serif}\n#gc-player[hidden]{display:none}\n#gc-player .np-row{position:relative;display:flex;flex-direction:column;padding:8px 8px 4px;gap:2px}\n#gc-player button{display:flex;align-items:center;justify-content:center;padding:0;border-radius:10px;min-width:0;min-height:0}\n#gc-player button:not(:disabled):hover{background:#ffffff12}\n#gc-player .np-info{gap:10px;justify-content:flex-start;text-align:start;margin-right:31px}\n.np-art{display:grid;place-items:center;flex:none;position:relative;width:52px;height:52px;border-radius:10px;overflow:hidden;color:#a0ece0;background:linear-gradient(135deg,#366266,#293a4c);font-size:25px}\n#gc-player .np-art img{object-fit:cover}\n.np-text{flex:1;min-width:0}\n#gc-player bdi{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.np-room{font-size:11px;font-weight:650;color:#8ee1d7}\n.np-track{font-size:15px;font-weight:650;line-height:1.45}\n.np-artist{font-size:12px;color:#ced4dc}\n#gc-player .np-size{position:absolute;right:2px;top:2px;z-index:2;color:#cbd4df;width:34px;height:34px}\n.np-actions{display:flex;justify-content:center;align-items:center;gap:5px}\n#gc-player .np-actions button{width:48px;height:38px}\n#gc-player .np-actions button:nth-child(2){background:#def8f2;color:#162832;border-radius:50%;width:34px;height:34px}\n#gc-player .np-actions button:disabled{opacity:.32}\n.np-meter{position:absolute;bottom:0;left:0;right:0;height:3px;background:#ffffff20}\n.np-meter i{display:block;height:100%;background:#80dfd1;transform-origin:left}\n#gc-player.mini{--nw:min(94%,178px);--nh:27px;border-radius:14px}\n#gc-player.mini .np-row{padding:6px}\n#gc-player.mini .np-art{width:34px;height:34px;font-size:18px}\n#gc-player.mini .np-artist,#gc-player.duet .np-artist{display:none}\n#gc-player.mini .np-track,#gc-player.duet .np-track{font-size:12px}\n#gc-player.duet .np-row{flex-direction:row;align-items:center;padding:7px 4px}\n#gc-player.duet .np-info{flex:1;margin-right:0;gap:5px}\n#gc-player.duet .np-row:first-of-type{padding-right:33px}\n#gc-player.duet .np-row+.np-row{border-top:1px solid #fff2;padding-right:33px}\n#gc-player.duet .np-art{width:34px;height:34px}\n#gc-player.duet .np-actions{gap:0}\n#gc-player.duet .np-actions button{width:31px;height:36px}\n#gc-player.duet .np-actions button:nth-child(2){height:31px}\n#gc-player.np-narrow:not(.mini){--nw:min(96%,clamp(215px,29%,248px));--nh:47px}\n#gc-player.np-narrow:not(.mini) .np-row{padding-block:4px}\n#gc-player.np-narrow:not(.mini) .np-art{width:38px;height:38px}\n#gc-player.np-narrow:not(.mini) .np-artist{font-size:10px}\n#gc-player.np-narrow:not(.mini) .np-track{font-size:12px}\n#gc-player.np-narrow.duet .np-art{display:none}\n\n#gc-player .np-search{flex:none;width:36px;height:38px;color:#9de9df;position:absolute;bottom:4px;left:6px;z-index:1}\n#gc-player:not(.duet):not(.mini) .np-search~.np-actions{padding-left:32px}\n#gc-player.mini:has(.np-search){--nw:min(96%,212px)}\n#gc-player.mini .np-search,#gc-player.duet .np-search{position:static;width:34px;height:36px}\n#gc-player.mini .np-row{flex-direction:row;align-items:center}\n#gc-player.mini .np-info{flex:1}\n#gc-player.duet .np-search+.np-info .np-art{display:none}\n#np-form{display:flex;gap:7px;margin:6px 0}\n#np-form input{min-width:0;flex:1;height:46px;background:#8881;color:inherit;padding:0 12px;border:1px solid var(--gc-line);border-radius:12px;font-size:16px;text-align:start}\n#np-form button{background:#acece3;color:#112b32;border-radius:12px;flex:0 0 46px;display:grid;place-items:center}\n#np-message:not(:empty){padding:12px 3px}\n#np-results button{min-height:50px;gap:10px;padding:9px 12px;justify-content:space-between;overflow-wrap:anywhere}\n#np-results svg{flex:none;color:var(--gc-ink)}\n:host{--genie-lit-glyph:#251b08;--genie-lit-disc:#ffe4a7;--genie-lit-edge:#fff4d7}\n.gc-light{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gc-light{-webkit-mask:var(--gc-mask) center / 100% 100%;mask:var(--gc-mask) center / 100% 100%}.gc-light i{position:absolute;inset:0;opacity:0;pointer-events:none}.gc-light i:first-child{background:#000}.gc-light i:last-child{background:var(--gc-tint,transparent)}.gc-light[data-light-state=off] i:first-child{opacity:.50}.gc-light[data-tint=on] i:last-child{opacity:.085}\n@media(prefers-reduced-motion:no-preference){.gc-light i{transition:opacity 350ms ease}}\n[data-genie-dim]{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n[data-shadow-ready]>.gc-light>i:first-child{visibility:hidden}\n</style>";
const GENIE_EDITOR_CANVAS_CSS=":host{container-type:inline-size}\n.edit.visual-editor{--ve-paper:var(--card-background-color,var(--ha-color-fill-neutral-quiet-resting,#f7f9fb));--ve-text:var(--primary-text-color,var(--ha-color-text-primary,#21252b));--ve-muted:var(--secondary-text-color,var(--ha-color-text-secondary,#505a65));--ve-line:var(--divider-color,var(--ha-color-border-neutral-quiet,#b4bbc4));--ve-accent:var(--primary-color,var(--ha-color-focus,#1565ad));--ve-focus:var(--ha-color-focus,var(--ve-accent));--ve-active:color-mix(in srgb,var(--ve-accent) 15%,var(--ve-paper));--ve-shadow:0 7px 26px #0003;position:relative;display:block;isolation:isolate;background:transparent;color:var(--ve-text);border:0;padding:0;border-radius:0;overflow:visible;font-family:var(--paper-font-body1_-_font-family,system-ui,Arial,sans-serif);line-height:1.4}\n.visual-editor h2,.visual-editor h3,.visual-editor p{margin:0}.visual-editor [hidden]{display:none!important}.visual-editor .intro,.visual-editor .messages,.visual-editor .drawing-info,.visual-editor .guide,.visual-editor .viewer-count,.visual-editor .viewer-status{color:var(--ve-muted)}\n.edit.visual-editor:not(.preview-mode) :is(input,select,button){font:inherit;background:transparent;color:var(--ve-text);border:1px solid var(--ve-line);border-radius:8px;padding:5px 8px;min-height:44px;max-width:100%}\n.edit.visual-editor:not(.preview-mode) button:hover:not(:disabled),.edit.visual-editor:not(.preview-mode) button[aria-pressed=true]{background:var(--ve-active)}.visual-editor button:disabled{opacity:.5;cursor:default}.edit.visual-editor :focus-visible{outline:2px solid var(--ve-focus);outline-offset:-3px}.visual-editor input:is([type=checkbox],[type=range]){accent-color:var(--ve-accent)}\n.visual-editor .ve-bar{min-height:52px;display:flex;align-items:center;justify-content:space-between;gap:3px 8px;border-block-end:1px solid var(--ve-line);padding:3px 6px;background:transparent}\n.visual-editor .ve-cluster{display:flex;align-items:center;gap:2px;min-width:0}.visual-editor .ve-cluster-end{margin-inline-start:auto}.visual-editor .ve-cluster-mid{padding-inline:4px;border-inline:1px solid var(--ve-line)}.visual-editor .ve-floortitle{display:flex;min-width:0;align-items:center;gap:8px}.visual-editor .ve-floortitle label{display:flex;gap:5px;align-items:center;font-size:13px}.visual-editor .ve-floortitle select{width:min(21vw,184px);min-width:88px;max-width:100%;border-color:transparent;font-weight:740}.visual-editor .ve-floortitle select:disabled{max-width:106px}.visual-editor .ve-floortitle span:not(.ve-text){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.visual-editor .ve-bar h2{font-size:15px;font-weight:720;white-space:nowrap;padding-inline:3px}\n.edit.visual-editor:not(.preview-mode) .ve-bar button,.edit.visual-editor:not(.preview-mode) .ve-zoom button,.edit.visual-editor:not(.preview-mode) .ve-sheet-button{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:4px 8px;font-size:13px;border-color:transparent;min-height:44px;min-width:44px;white-space:nowrap}\n.edit.visual-editor:not(.preview-mode) .ve-bar #save{background:var(--ve-active);border-color:var(--ve-line);padding-inline:12px;font-weight:780}.visual-editor .ve-icon-only .ve-text{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.visual-editor .ve-bar svg,.visual-editor .ve-zoom svg,.visual-editor .ve-sheet-button svg{width:18px;height:18px;flex:none}.visual-editor .ve-cluster button svg[aria-hidden]{pointer-events:none}.visual-editor .ve-history[dir=rtl] svg{transform:scaleX(-1)}\n.visual-editor .ve-feedback{display:flex;align-items:center;justify-content:space-between;min-width:0;min-height:25px;font-size:12px;gap:5px;padding:1px 8px}.visual-editor .ve-feedback p{color:var(--ve-text);overflow-wrap:anywhere}.visual-editor .ve-feedback .drawing-info{flex:0 0 auto;font-variant-numeric:tabular-nums}.visual-editor .ve-feedback:has(#messages:empty):has(#draft-flag:empty){display:none}.visual-editor .ve-feedback:has(#messages:empty) #messages{display:none}.visual-editor .ve-feedback:has(#draft-flag:empty) #draft-flag{display:none}\n.visual-editor .ve-main{display:grid;grid-template-columns:minmax(0,1fr);direction:ltr;gap:0;position:relative;min-width:0;align-items:stretch;padding:0}.visual-editor .ve-main.has-selection{grid-template-columns:minmax(0,1fr) minmax(0,20%)}.visual-editor .ve-work{min-width:0;grid-column:1;background:transparent;grid-row:1}.visual-editor .ve-inspector{grid-row:1;grid-column:2;min-width:0;padding:10px 9px 0;border-inline-start:1px solid var(--ve-line);background:transparent;overflow:hidden}.visual-editor[dir=rtl] :is(.ve-inspector,.ve-dialog,.ve-draw-tools){direction:rtl}.visual-editor .ve-inspector:not([data-picked]){display:none}\n.visual-editor .ve-details-head{padding:3px 3px 7px;display:flex;justify-content:space-between;gap:4px;align-items:start}.visual-editor .ve-details-head h3{font-size:17px;line-height:1.25;overflow-wrap:anywhere;flex:1}.visual-editor .ve-inspector .ve-sheet-button{display:none}.visual-editor .ve-body{max-height:calc(var(--ve-size) - 68px);max-height:calc(var(--ve-size) - 68px);overflow:auto;padding:0 3px 11px;scroll-padding:6px;overscroll-behavior:contain}.visual-editor .ve-topic{color:var(--ve-muted);font-size:11px;font-weight:650;margin:0 0 3px}.visual-editor .ve-meta{color:var(--ve-muted);font-size:12px;line-height:1.45}.visual-editor .ve-fields{display:grid;gap:9px;align-content:start}.visual-editor .ve-fields>section{min-width:0}.visual-editor .ve-fields input,.visual-editor .ve-fields select,.visual-editor .ve-dialog select,.visual-editor .ve-dialog input{width:100%;min-width:0;min-height:44px;font-size:13px}.visual-editor .ve-coords{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.visual-editor .ve-coords input{direction:ltr;font-variant-numeric:tabular-nums}.visual-editor .ve-fields .ve-label-row{display:flex;gap:5px;justify-content:space-between;align-items:center}\n.visual-editor .ve-view{--ve-size:clamp(278px,calc(100dvh - var(--genie-editor-shell-height,188px)),940px);height:var(--ve-size);overflow:hidden;position:relative;isolation:isolate;background:transparent;direction:ltr;touch-action:none;outline-offset:-2px}\n.visual-editor .ve-main{--ve-size:clamp(278px,calc(100dvh - var(--genie-editor-shell-height,188px)),940px)}.visual-editor .ve-plane{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);touch-action:none}.visual-editor .ve-plane img{display:block;width:100%;height:100%;max-width:none;user-select:none;pointer-events:none}.visual-editor .ve-plane #draw{position:absolute;inset:0;width:100%;height:100%;touch-action:none}.visual-editor #draw:focus-visible{outline:1px dashed var(--ve-accent);outline-offset:1px}\n.visual-editor .ve-overlay,.visual-editor .ve-paint,.visual-editor .ve-links{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;overflow:visible}.visual-editor .ve-paint{z-index:2}.visual-editor .ve-overlay{z-index:3}\n.visual-editor .ve-zoom{position:absolute;inset-inline-start:8px;bottom:7px;display:flex;align-items:center;background:var(--ve-paper);border:1px solid var(--ve-line);border-radius:24px;padding:0 2px;z-index:7;direction:ltr;box-shadow:var(--ve-shadow)}.visual-editor .ve-zoom output{font-variant-numeric:tabular-nums;text-align:center;min-width:41px;font-size:12px;color:var(--ve-muted)}.edit.visual-editor:not(.preview-mode) .ve-zoom button{border-radius:20px;min-width:44px;padding:4px}\n.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-grab{position:absolute;z-index:1;display:grid;place-items:center;transform:translate(-50%,-50%);min-height:44px;width:44px;height:44px;padding:0;border:0;background:transparent;color:#fff;box-shadow:none;border-radius:50%;pointer-events:auto;touch-action:none;cursor:grab}.visual-editor .ve-grab::before{content:'';position:absolute;inset:4px;background:#20262de8;box-shadow:0 1px 5px #0007;border:1px solid #ffffff94;border-radius:50%;z-index:-1}.visual-editor .ve-grab.is-selected::before{border:2px solid #fff;box-shadow:0 0 0 2px var(--ve-accent),0 2px 5px #0008}.visual-editor .ve-grab:active{cursor:grabbing}.visual-editor .ve-grab svg{width:21px;height:21px}.edit.visual-editor:not(.preview-mode) .ve-grab:focus-visible{outline:2px dashed #fff;outline-offset:1px;filter:drop-shadow(0 0 2px #000)}\n.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-grab.ve-effect{z-index:5}.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-grab.ve-handle{z-index:6}.visual-editor .ve-grab.ve-handle::before{inset:15px;background:var(--ve-accent);border:2px solid white;box-shadow:0 0 0 1px #171717}.visual-editor .ve-grab.ve-effect::before{inset:14px;background:#21262c;border:2px solid white;box-shadow:0 0 0 2px var(--ve-accent)}.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-grab.ve-effect.same-spot{transform:translate(-50%,-50%) translate(var(--ve-ex,22px),var(--ve-ey,22px))}\n.visual-editor .ve-pan{cursor:grab}.visual-editor .ve-pan .ve-overlay,.visual-editor .ve-pan .ve-overlay *,.visual-editor .ve-draw .ve-overlay,.visual-editor .ve-draw .ve-overlay *{pointer-events:none!important}.visual-editor .ve-paint .gc-fan-effect{position:absolute;transform:translate(-50%,-50%);pointer-events:none}.visual-editor .ve-paint .gc-fan-effect{width:38px;height:38px;display:grid;place-items:center;background:#161f27de;color:white;border-radius:50%;border:1px solid #fff9}.visual-editor .ve-paint .gc-fan-effect svg{width:24px;height:24px}@media(prefers-reduced-motion:no-preference){.visual-editor .ve-paint .gc-fan-effect svg{animation:ve-spin 1.5s linear infinite}@keyframes ve-spin{to{transform:rotate(360deg)}}}\n.visual-editor .ve-dialog{width:min(490px,calc(100vw - 28px));max-width:calc(100vw - 28px);max-height:min(83dvh,720px);border:1px solid var(--ve-line);border-radius:13px;padding:12px 14px 16px;background:var(--ve-paper);color:var(--ve-text);box-shadow:var(--ve-shadow);overflow-y:auto;overscroll-behavior:contain;scroll-padding:65px}.visual-editor .ve-dialog::backdrop{background:#0006}.visual-editor .ve-dialog h3{font-size:18px}.visual-editor .ve-dialog-head{min-height:48px;display:flex;justify-content:space-between;align-items:center;gap:8px;border-block-end:1px solid var(--ve-line);margin-block-end:11px}.edit.visual-editor:not(.preview-mode) .ve-dialog-head button{width:44px;min-width:44px;display:grid;place-items:center;border:0}.visual-editor .ve-dialog .ve-chooser-actions,.visual-editor .ve-panel-row{display:flex;gap:6px;flex-wrap:wrap;align-items:end;padding:7px 0}.visual-editor .ve-dialog .ve-chooser-actions button{min-width:120px}.visual-editor .ve-settings-group{border:0;border-bottom:1px solid var(--ve-line);margin:0;padding:2px 0 6px}.visual-editor .ve-settings-group>summary{display:list-item;cursor:pointer;min-height:44px;padding:12px 3px;font-weight:730;color:var(--ve-text)}.visual-editor .record-options{display:grid;gap:8px;padding:3px 1px 8px}.visual-editor .viewer-panel,.visual-editor .package-panel,.visual-editor .package-confirm,.visual-editor .edit-shutters{background:transparent;border-color:var(--ve-line);margin:5px 0}.visual-editor .package-panel h3,.visual-editor .edit-shutters h3{font-size:14px}.visual-editor .viewer-options label{display:flex}.visual-editor .viewer-options input[type=checkbox]{width:18px;min-height:0}.visual-editor .ve-draw-tools{border-block-end:1px solid var(--ve-line);padding:5px 7px;display:grid;gap:5px;font-size:12px}.visual-editor .ve-draw-tools button{background:var(--ve-paper)}\n@container (max-width:1120px){.visual-editor .ve-bar h2{display:none}}\n@container (max-width:840px){.visual-editor .ve-main.has-selection{grid-template-columns:minmax(0,1fr)}.visual-editor .ve-inspector{grid-column:1;grid-row:2;border:0;z-index:8;padding:0 6px 3px;background:transparent;box-shadow:none}.visual-editor .ve-details-head{padding:0 7px;align-items:center;border-block-start:1px solid var(--ve-line)}.visual-editor .ve-details-head h3{text-overflow:ellipsis;overflow:hidden;white-space:nowrap;font-size:14px}.visual-editor .ve-inspector .ve-sheet-button{display:inline-flex}.visual-editor .ve-inspector .ve-topic{display:none}.visual-editor .ve-body{position:absolute;inset-inline:8px;bottom:49px;max-height:min(45dvh,390px);background:var(--ve-paper);box-shadow:var(--ve-shadow);border:1px solid var(--ve-line);border-radius:12px 12px 4px 4px;padding:9px;z-index:8}.visual-editor .ve-inspector:not(.is-open) .ve-body{display:none}.visual-editor .ve-fields{grid-template-columns:repeat(auto-fit,minmax(min(100%,146px),1fr));align-items:end}.visual-editor .ve-view,.visual-editor .ve-main{--ve-size:clamp(220px,calc(100dvh - var(--genie-editor-shell-height,238px)),770px)}}\n@container(max-width:500px){.visual-editor .ve-bar{display:grid;grid-template-columns:minmax(84px,1fr) auto;gap:2px 4px;padding-inline:2px}.visual-editor .ve-bar .ve-cluster-end{grid-row:1;grid-column:2;margin-inline-start:0}.visual-editor .ve-cluster-mid{grid-row:2;grid-column:1/-1;border:0;border-block-start:1px solid var(--ve-line);justify-content:space-between;padding-inline:0}.visual-editor .ve-floortitle select{width:100%;min-width:76px}.visual-editor .ve-floortitle label{flex:1;min-width:0}.visual-editor .ve-floortitle label>span{display:none}.edit.visual-editor:not(.preview-mode) .ve-bar button{min-height:44px;padding-inline:6px;font-size:12px}.visual-editor .ve-bar svg{width:17px;height:17px}.visual-editor .ve-view,.visual-editor .ve-main{--ve-size:clamp(205px,calc(100dvh - var(--genie-editor-shell-height,256px)),590px)}.visual-editor .ve-zoom{inset-inline-start:4px;bottom:4px}.visual-editor .ve-details-head{gap:1px}.visual-editor .ve-dialog{margin-block:auto 10px}.visual-editor .ve-inspector .ve-body{max-height:52dvh}}\n.visual-editor .ve-empty{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:12px;padding:12px;text-align:center}.visual-editor .ve-empty label{max-width:min(420px,90%)}.visual-editor .ve-details-head>div{min-width:0}.edit.visual-editor:not(.preview-mode) .ve-settings-group .viewer-panel input[type=checkbox]{width:18px;height:18px;min-height:0;padding:0}\n.edit.visual-editor:not(.preview-mode) .ve-inspector .ve-sheet-button{display:none}.visual-editor .ve-feedback:not(:has(.ve-simulation[hidden])){display:flex}.visual-editor .ve-simulation{font-size:12px;color:var(--ve-muted);border-inline-start:2px solid var(--ve-accent);padding-inline-start:6px}.visual-editor .ve-feedback #messages:not(:empty)+.ve-simulation{display:none}.visual-editor .ve-modal-feedback:empty{display:none}.visual-editor .ve-modal-feedback{margin-block:4px 7px;color:var(--ve-text)}.visual-editor dialog[open]:has(.ve-modal-feedback:not(:empty)) .ve-dialog-head{margin-block-end:4px}\n@container(max-width:840px){.edit.visual-editor:not(.preview-mode) .ve-inspector .ve-sheet-button{display:inline-flex}.visual-editor .ve-view{--ve-toolbar-clear:49px;height:min(var(--ve-size),var(--ve-fit-height,var(--ve-size)))}.visual-editor .ve-body{overscroll-behavior:contain}.visual-editor .ve-sheet-button{margin-inline-start:4px}}\n@container(max-width:840px){.visual-editor .ve-inspector .ve-body{max-height:min(45dvh,390px,max(140px,calc(var(--ve-render-height,255px) - 20px)));bottom:46px}}@container(max-width:500px){.visual-editor .ve-inspector .ve-body{max-height:min(48dvh,max(126px,calc(var(--ve-render-height,250px) - 16px)))}}\n/* On a phone, keep the map visible while the selected control's properties are open. */\n@container(max-width:500px){.visual-editor .ve-inspector .ve-body{position:static;inset:auto;max-height:min(36dvh,240px);margin:0 0 4px;border-radius:10px;box-shadow:none}}\n/* Native WebKit selects can paint light chrome with dark-theme text. */\n.edit.visual-editor:not(.preview-mode) select{appearance:none;-webkit-appearance:none;background-color:var(--ve-paper);padding-inline-end:25px;background-image:linear-gradient(45deg,transparent 50%,var(--ve-muted) 50%),linear-gradient(135deg,var(--ve-muted) 50%,transparent 50%);background-size:5px 5px;background-position:right 13px center,right 8px center;background-repeat:no-repeat}\n.edit.visual-editor:not(.preview-mode)[dir=rtl] select,.edit.visual-editor:not(.preview-mode) dialog[dir=rtl] select{background-position:left 8px center,left 13px center}\n/* The inventory lives in a dialog, leaving the floor image at its usual size. */\n.visual-editor #ve-dialog-inventory{width:min(555px,calc(100vw - 26px));padding-bottom:9px;overflow:hidden}\n.visual-editor .ve-inventory-content{display:grid;min-width:0;gap:8px;grid-template-rows:auto auto auto minmax(0,1fr);max-height:min(calc(80dvh - 63px),560px)}\n.visual-editor .ve-inventory-content input[type=search]{width:100%;background:var(--ve-paper)}\n.visual-editor .ve-inventory-filters{display:flex;flex-wrap:wrap;gap:4px}\n.edit.visual-editor:not(.preview-mode) .ve-inventory-filters button{font-size:12px;padding-inline:8px}\n.visual-editor .ve-inventory-label{display:flex;align-items:center;gap:7px;min-height:44px;color:var(--ve-text);font-weight:650;cursor:pointer}\n.edit.visual-editor:not(.preview-mode) .ve-inventory-label input{width:18px;height:18px;min-height:0;accent-color:var(--ve-accent)}\n.visual-editor .ve-inventory-rows{list-style:none;overflow:auto;overscroll-behavior:contain;margin:0;padding:3px;min-height:0;display:grid;align-content:start;gap:4px;border-block-start:1px solid var(--ve-line)}\n.edit.visual-editor:not(.preview-mode) .ve-inventory-row{width:100%;display:grid;grid-template-columns:23px minmax(0,1fr) auto;gap:7px;align-items:center;text-align:start;cursor:pointer;padding:7px 8px}\n.visual-editor .ve-inventory-row[aria-current=true]{border-color:var(--ve-accent);background:var(--ve-active)}\n.visual-editor .ve-inventory-icon svg{width:20px;height:20px;display:block}\n.visual-editor .ve-inventory-name{display:grid;min-width:0;font-weight:650;overflow-wrap:anywhere}.visual-editor .ve-inventory-id,.visual-editor .ve-inventory-floor{font-size:11px;color:var(--ve-muted);font-weight:500;display:block;overflow-wrap:anywhere}\n.visual-editor .ve-inventory-status{font-size:11px;max-width:115px;text-align:end;color:var(--ve-muted)}.visual-editor .ve-inventory-status.unmapped{font-weight:750;color:var(--ve-text);border:1px dashed var(--ve-muted);border-radius:5px;padding:2px 4px}.visual-editor .ve-inventory-empty{padding:10px;color:var(--ve-muted)}\n.visual-editor .ve-switch-names{position:absolute;inset:0;pointer-events:none;z-index:4}.visual-editor .ve-switch-name{position:absolute;pointer-events:none;max-width:min(145px,40%);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#20262d;color:#fff;border:1px solid #fff9;border-radius:5px;padding:2px 5px;font-size:11px;line-height:1.3;font-weight:680;box-shadow:0 1px 4px #0008}\n.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-control.is-selected{z-index:4}\n@container(max-width:500px){.visual-editor .ve-inventory-status{max-width:83px}.visual-editor .ve-switch-name{font-size:10px}}\n.visual-editor .ve-switch-leaders{position:absolute;inset:0;width:100%;height:100%}\n.visual-editor .ve-inventory-id{justify-self:start;max-width:100%}\n@container(max-width:500px){.visual-editor #ve-inventory .ve-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}\n.visual-editor .ve-inventory-name>bdi{justify-self:start;max-width:100%}\n/* Reduce visual weight without shrinking the 44px button or its focus outline. */\n.visual-editor .ve-control::before,.visual-editor .ve-control>svg{transform:scale(.9)}\n\n/* Simulated lamp state is a visual cue, not an editing-button action. */\n.edit.visual-editor:not(.preview-mode) .ve-overlay .ve-control[data-sim-light=on]{color:var(--genie-lit-glyph)}\n.visual-editor .ve-control[data-sim-light=on]::before{background:var(--genie-lit-disc);border-color:var(--genie-lit-edge)}\n/* Live mode and missing bindings use shape and text as well as color. */\n.visual-editor .ve-live-warning{display:flex;align-items:center;flex-wrap:wrap;gap:2px 8px;border:1px solid #a74c11;border-inline-start-width:4px;border-radius:8px;margin:5px 6px 0;padding:6px 8px;background:#ffead4;color:#542909;font-size:13px;line-height:1.4}\n.visual-editor .ve-live-warning svg{display:block;width:19px;height:19px}.visual-editor #ve-live-state{margin-inline-start:auto;font-weight:650;overflow-wrap:anywhere}\n.edit.visual-editor:not(.preview-mode) .ve-bar #ve-live[aria-pressed=true]{background:#ffad58;color:#321c0c;border-color:#a74c11}\n.edit.visual-editor:not(.preview-mode)[data-live-test] .ve-bar #ve-live:focus-visible{outline-color:#542909}\n.edit.visual-editor:not(.preview-mode)[data-live-test] .ve-overlay .ve-control{cursor:pointer}\n.visual-editor .ve-unassigned-badge{position:absolute;inset:0 0 auto auto;display:grid;place-items:center;width:17px;height:17px;border:1px solid #412407;border-radius:50%;background:#ffd18d;color:#412407;pointer-events:none;z-index:2}\n.visual-editor .ve-grab .ve-unassigned-badge svg{width:13px;height:13px}\n.visual-editor .ve-filter-empty{margin:6px 9px;color:var(--ve-muted);font-size:13px}\n.edit.visual-editor:not(.preview-mode) .ve-fields #ve-remove{display:flex;grid-column:1/-1;align-items:center;justify-content:center;gap:6px;background:#ffe8e7;border:1px solid #ad4240;color:#781e1b;font-weight:700}\n.edit.visual-editor:not(.preview-mode) .ve-fields #ve-remove:hover{background:#ffd7d6}.visual-editor #ve-remove svg{width:18px;height:18px;flex:none}\n@container(max-width:720px){.visual-editor #ve-unassigned .ve-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}\n@container(max-width:500px){.visual-editor .ve-cluster-mid{flex-wrap:wrap;justify-content:start}.visual-editor .ve-cluster-mid :is(#ve-sim,#ve-add) .ve-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.visual-editor #ve-live-state{flex-basis:100%;margin-inline-start:27px}.edit.visual-editor:not(.preview-mode) .ve-bar .ve-cluster-mid button{padding-inline:5px}}\n@container(min-width:501px) and (max-width:900px){.visual-editor .ve-bar{display:grid;grid-template-columns:minmax(105px,1fr) auto;gap:2px 6px}.visual-editor .ve-cluster-end{grid-row:1;grid-column:2;margin-inline-start:0}.visual-editor .ve-cluster-mid{grid-row:2;grid-column:1/-1;border:0;border-block-start:1px solid var(--ve-line);flex-wrap:wrap;padding-inline:0}}\n.visual-editor .ve-live-warning{display:grid;grid-template-columns:19px minmax(0,1fr) auto}\n.visual-editor .ve-live-warning strong{min-width:0}.visual-editor #ve-live-state{grid-column:3;margin:0}\n.visual-editor .ve-control[data-live-unavailable]::before{border-style:dashed;background:#30353ade}\n.visual-editor[data-live-test] .ve-bar .ve-cluster-mid>button:not(#ve-live),.visual-editor[data-live-test] .ve-cluster-end{display:none}\n@container(max-width:900px){.visual-editor[data-live-test] .ve-bar{display:flex;justify-content:space-between}.visual-editor[data-live-test] .ve-cluster-mid{border:0}}\n@container(max-width:500px){.visual-editor .ve-live-warning{grid-template-columns:19px minmax(0,1fr);align-items:start}.visual-editor #ve-live-state{grid-column:2}.visual-editor[data-live-test] .ve-bar #ve-live{flex:none}.visual-editor[data-live-test] .ve-floortitle select{width:min(43vw,172px)}}\n.visual-editor .ve-inventory-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px;align-items:stretch;min-width:0}\n.edit.visual-editor:not(.preview-mode) .ve-inventory-probe{min-width:52px;font-size:12px;margin:0;white-space:nowrap;background:var(--ve-active)}\n.visual-editor .ve-inventory-item .ve-inventory-name{min-width:0;overflow-wrap:anywhere}\n.visual-editor .ve-inventory-test{display:grid;gap:8px;overflow:auto;max-height:min(calc(78dvh - 72px),535px);padding:2px 2px 4px;overscroll-behavior:contain}\n.visual-editor .ve-inventory-test h4{margin:0;font-size:17px;overflow-wrap:anywhere}.visual-editor .ve-test-warning{padding:8px;border:1px solid #a74c11;border-radius:8px;background:#ffead4;color:#542909}\n.visual-editor #ve-test-state{background:var(--ve-active);border:1px solid var(--ve-line);border-radius:8px;padding:7px 8px;font-weight:750;overflow-wrap:anywhere}\n.visual-editor .ve-test-actions{display:flex;flex-wrap:wrap;gap:7px}.visual-editor .ve-test-actions button{min-width:84px}.visual-editor #ve-test-result:empty{display:none}.visual-editor #ve-test-back{justify-self:start}\n@container(max-width:500px){.edit.visual-editor:not(.preview-mode) .ve-inventory-probe{padding-inline:4px;min-width:44px}.visual-editor .ve-inventory-row{gap:5px}.visual-editor .ve-inventory-item .ve-inventory-status{max-width:62px}}\n.visual-editor #ve-dialog-overlap{width:min(580px,calc(100vw - 24px));max-width:calc(100vw - 24px)}\n.visual-editor .ve-fix-desc,.visual-editor .ve-fix-note{margin:5px 0 9px;font-size:13px;color:var(--ve-muted);line-height:1.4}\n.visual-editor .ve-fix-controls,.visual-editor .ve-fix-choices{display:grid;gap:5px}.visual-editor .ve-fix-controls label{min-width:0}.visual-editor .ve-fix-controls select{width:100%;min-height:38px}.visual-editor .ve-fix-map{position:relative;line-height:0;background:#182325;border:1px solid var(--ve-line);border-radius:8px;overflow:hidden;margin:10px auto 8px;width:min(100%,calc(36dvh * var(--ve-fix-ratio,1.5)))}.visual-editor .ve-fix-map img{display:block;width:100%;height:auto}.visual-editor .ve-fix-map svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.visual-editor .ve-fix-map rect{stroke-width:2.5px;stroke-linejoin:round}\n.visual-editor .ve-fix-legend{display:flex;gap:4px 12px;flex-wrap:wrap;font-size:12px}.visual-editor .ve-fix-legend span:before{content:'';display:inline-block;width:11px;height:7px;margin-inline-end:4px;border:2px solid var(--ve-fix-line);border-radius:2px}.visual-editor .ve-fix-map [data-role=anchor],.visual-editor .ve-fix-legend [data-role=anchor]{--ve-fix-line:#83c8ff;stroke:var(--ve-fix-line);fill:#83c8ff22}.visual-editor .ve-fix-map [data-role=current],.visual-editor .ve-fix-legend [data-role=current]{--ve-fix-line:#ffc075;stroke:var(--ve-fix-line);stroke-dasharray:6 3;fill:none}.visual-editor .ve-fix-map [data-role=proposed],.visual-editor .ve-fix-legend [data-role=proposed]{--ve-fix-line:#99edaa;stroke:var(--ve-fix-line);fill:#99edaa22}\n.visual-editor .ve-fix-actions{display:flex;align-items:center;justify-content:end;gap:8px;margin-top:10px}.visual-editor .ve-fix-actions button{min-height:44px}.visual-editor #ve-fix-apply:not(:disabled){background:var(--ve-accent);color:var(--ve-accent-ink,#172330)}\n@container(max-width:500px){.visual-editor .ve-bar .ve-cluster-mid #ve-fix-overlap .ve-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}\n.visual-editor .ve-fix-actions{position:sticky;bottom:-1px;background:var(--ve-paper);padding-block:6px 4px;margin-top:5px;border-block-start:1px solid var(--ve-line)}\n.visual-editor .ve-fix-legend [data-role=current]:before{border-style:dashed}\n@container(max-width:420px){.visual-editor .ve-bar .ve-cluster-mid #ve-live .ve-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.visual-editor[data-live-test] .ve-bar .ve-cluster-mid #ve-live .ve-text{position:static;width:auto;height:auto;overflow:visible;clip-path:none}}\n@media(max-height:680px){.visual-editor #ve-dialog-overlap{max-height:calc(100dvh - 18px)}.visual-editor .ve-fix-map{width:min(100%,calc(29dvh * var(--ve-fix-ratio,1.5)))}}\n\n.ve-quick-editor{margin-block:14px}.ve-quick-editor h4{margin:0 0 4px}.ve-quick-editor .intro{margin:4px 0 8px}.ve-quick-list{padding:0;list-style:none;display:grid;gap:7px;margin-block:8px 12px}.ve-quick-list li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;border:1px solid var(--divider-color,#80808077);padding:8px;border-radius:9px}.ve-quick-list label,.ve-quick-list input,.ve-quick-list select{min-width:0;width:100%}.ve-quick-id{grid-column:1/-1;justify-self:start;font-size:12px;overflow-wrap:anywhere;direction:ltr}.ve-quick-order{grid-column:1/-1;display:flex;gap:4px}.ve-quick-order button{min-width:44px;min-height:44px;padding:0}\n\n.ve-music-preview{position:absolute;z-index:3;transform:translate(-50%,-50%);width:25%;aspect-ratio:2.55;pointer-events:none;display:grid;place-items:center;text-align:center;background:#182530ed;color:#9ce9dd;border:1px dashed currentColor;border-radius:12px;font:600 12px system-ui}\n:host{--genie-lit-glyph:#251b08;--genie-lit-disc:#ffe4a7;--genie-lit-edge:#fff4d7}\n.gc-light{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gc-light{-webkit-mask:var(--gc-mask) center / 100% 100%;mask:var(--gc-mask) center / 100% 100%}.gc-light i{position:absolute;inset:0;opacity:0;pointer-events:none}.gc-light i:first-child{background:#000}.gc-light i:last-child{background:var(--gc-tint,transparent)}.gc-light[data-light-state=off] i:first-child{opacity:.50}.gc-light[data-tint=on] i:last-child{opacity:.085}\n@media(prefers-reduced-motion:no-preference){.gc-light i{transition:opacity 350ms ease}}\n[data-genie-dim]{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n[data-shadow-ready]>.gc-light>i:first-child{visibility:hidden}\n";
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

// Shared interactive presentation. Integrations enter through the host adapter.
const UI={
 he:{title:'מפת הבית',eyebrow:'ג׳יני · תצוגה מקדימה',ha:'ג׳יני · Home Assistant',local:'הדמיה מקומית',connected:'מחובר ל־Home Assistant',disconnected:'אין ישויות זמינות',language:'English',list:'תצוגת קומה',overview:'סקירה',detail:'תאורה ותריסים',map:'מפת קומה',floor:'בחירת קומה',art:'הדמיית קומה',rooms:'כל החדרים בקומה',controls:'בקרי החדר שנבחר',scene:'מצבי תאורה בקומה הנוכחית',onScene:'הדלקת הקומה',evening:'מצב ערב',offScene:'כיבוי הקומה',applied:'מצב התאורה בקומה עודכן',disclaimer:'בית לדוגמה. אין חיבור למכשירים אמיתיים.',reconnect:'החזר חיבור',disconnect:'הדמה ניתוק',reset:'איפוס הדגמה',resetDone:'ההדגמה אופסה',missing:'לא זמין',on:'דולק',off:'כבוי',count:(on,total)=>`תאורה פעילה: ${on} מתוך ${total}`,faults:(n)=>` · ללא נתונים: ${n}`,noData:'אין נתונים זמינים כרגע.',powerOnly:'התקן זה תומך בהדלקה ובכיבוי בלבד.',brightness:'עוצמה',colors:'גוון תאורה',gold:'זהוב',pink:'ורוד',blue:'תכלת',cover:'תריס',coverDetails:'פרטים',coverAction:'פתיחת בקרי תריס',sent:'הפעולה נשלחה ל־Home Assistant',failed:'הפעולה נכשלה ב־Home Assistant', unavailable:'אזור אחד אינו זמין',available:'החיבור בהדגמה חזר',devices:'מכשירים בחדר',quick:'תרחישים בקומה',roomDetails:'פרטי החדר',unbound:'ללא תאורה משויכת'},
 en:{title:'Home floorplan',eyebrow:'Genie · Preview',ha:'Genie · Home Assistant',local:'Offline demo',connected:'Connected to Home Assistant',disconnected:'No entities available',language:'עברית',list:'View mode',overview:'Overview',detail:'Lights and shades',map:'Floor map',floor:'Choose floor',art:'Floor illustration',rooms:'All rooms on this floor',controls:'Selected room controls',scene:'Lighting presets for this floor',onScene:'Floor lights on',evening:'Evening',offScene:'Floor lights off',applied:'Floor lighting preset applied',disclaimer:'Fictional home. No connection to real devices.',reconnect:'Restore connection',disconnect:'Simulate disconnect',reset:'Reset demo',resetDone:'Demo reset',missing:'Unavailable',on:'On',off:'Off',count:(on,total)=>`Lights on: ${on} of ${total}`,faults:(n)=>` · Unavailable: ${n}`,noData:'No data available right now.',powerOnly:'This device supports on and off only.',brightness:'Brightness',colors:'Light color',gold:'Warm',pink:'Pink',blue:'Blue',cover:'Shade',coverDetails:'Details',coverAction:'Open shade controls',sent:'Action sent to Home Assistant',failed:'Home Assistant action failed',unavailable:'One room is unavailable',available:'Demo connection restored',devices:'Room devices',quick:'Scenes on this floor',roomDetails:'Room details',unbound:'No light assigned'}
};
const GENIE_SHADES=[['gold','#ffbf65'],['pink','#f487bb'],['blue','#79bcff']];
function mountDashboard(root,{scene,assets,adapter=null,language='he',noticeByLanguage=null,toolsVisible=true,markerBindings=null}){
  const {floors,coverFloor}=parseScene(scene,assets), $=id=>root.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const state=Object.create(null), media=matchMedia('(max-width:590px)'); let lang=language==='en'?'en':'he',floor=0,selected=0,unavailable=false,cover=68,covers={},shutters={},localShutters=Object.create(null),scenes={},online=false,view='detail',overlayFloor=null;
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
      const shown=!markerBindings||entityDomain(markerBindings.shutters?.[s.id])==='cover';
      const item=!shown?null:adapter?shutters[s.id]:{ready:true,position:localShutters[s.id]??65,features:7}, node=art.children[i];
      const pos=item?.ready?item.position:null, motion=item?.ready&&['opening','closing'].includes(item.state)?item.state:null;
      node.hidden=!item;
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
    const unbound=i=>(adapter&&state[f.rooms[i].id].configured===false)||(markerBindings&&!['light','switch'].includes(entityDomain(markerBindings.lights?.[f.rooms[i].id]))), missing=i=>adapter?!state[f.rooms[i].id].available:unavailable&&i===0, say=i=>unbound(i)?c.unbound:missing(i)?c.missing:state[f.rooms[i].id].on?c.on:c.off, roomOnly=i=>missing(i)&&state[f.rooms[i].id].devices?.length;
    const overlay=$('overlay');
    if(overlayFloor!==f.id){overlayFloor=f.id;overlay.replaceChildren(...f.rooms.map(r=>genieMask(r.id,r.mask)));}
    let on=0,miss=0,total=0;
    [...overlay.querySelectorAll('[data-room-mask]')].forEach((n,i)=>{
     const r=f.rooms[i],s=state[r.id],m=missing(i)||unbound(i);if(!unbound(i)){total++;if(m)miss++;else if(s.on)on++;}
     const h=s.explicitColor?GENIE_SHADES[s.color]?.[1]:null,tint=adapter?s.actualRgb:h?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):null;
     geniePaintMask(n,m?'unknown':s.on?'on':'off',tint);
    });genieShadows(overlay);
    $('zonehits').innerHTML=f.rooms.map((r,i)=>unbound(i)&&markerBindings?'':`<button id="zone${i}" type="button" class="zone ${unbound(i)?'unbound':missing(i)?'unknown':state[r.id].on?'on':''} ${i===selected?'active':''}" style="--x:${r.x}%;--y:${r.y}%" aria-pressed="${state[r.id].on&&!missing(i)}" aria-label="${esc(label(r,'name'))}, ${roomOnly(i)?c.roomDetails:say(i)}" ${roomOnly(i)?`data-pick="${i}"`:`data-toggle="${i}"`} ${missing(i)&&!roomOnly(i)?'disabled':''}><span class="dot" aria-hidden="true">${unbound(i)?'·':missing(i)?'!':icon}</span><span class="name" aria-hidden="true">${esc(label(r,'name'))}</span></button>`).join('');
    renderShutters(f);
    $('count').textContent=c.count(on,total)+(miss?c.faults(miss):'');
    $('rooms').innerHTML=f.rooms.map((r,i)=>`<div class="row"><button class="pick" id="pick${i}" data-pick="${i}" ${i===selected?'aria-current="true"':''}>${esc(label(r,'name'))}</button><button class="toggle" id="toggle${i}" data-toggle="${i}" aria-label="${esc(label(r,'name'))}, ${say(i)}" aria-pressed="${state[r.id].on&&!missing(i)}" ${missing(i)?'disabled':''}>${say(i)}</button></div>`).join('');
    const r=f.rooms[selected],s=state[r.id];$('detail').innerHTML=`<h3>${esc(label(r,'name'))} · ${say(selected)}</h3>${unbound(selected)?'':missing(selected)?`<p>${c.noData}</p>`:!s.dimmer?`<p>${c.powerOnly}</p>`:`<label class="level">${c.brightness} <input id="brightness" type="range" min="1" max="100" value="${s.level}"><bdi id="brightnessv">${s.level}%</bdi></label>${s.rgb?`<div role="group" class="swatches" aria-label="${c.colors}">${GENIE_SHADES.map(([n,h],i)=>`<button id="color${i}" class="swatch" style="--s:${h}" aria-label="${c[n]}" aria-pressed="${(adapter||s.explicitColor)&&s.color===i}" data-color="${i}"><span></span></button>`).join('')}</div>`:''}`}${!adapter&&f.id===coverFloor?`<label class="level cover-control">${c.cover} <input id="cover" type="range" min="0" max="100" value="${cover}"><bdi id="coverv">${cover}%</bdi></label>`:''}${cv?`<div class="level cover-control">${c.cover} ${!cv.ready?`<span>${c.missing}</span>`:`${cv.adjustable&&cv.position!==null?`<input id="coverpos" aria-label="${c.cover}" type="range" min="0" max="100" value="${cv.position}"><bdi id="coverv">${cv.position}%</bdi>`:''}<button id="cover" class="quiet" aria-label="${c.coverAction}">${cv.position!==null&&(!cv.adjustable)?`${cv.position}% · `:''}${c.coverDetails}</button>`}</div>`:''}`;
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
    else if(d.color!==undefined){const r=skill().rooms[selected],s=state[r.id];if(adapter){if(s.rgb)send(r,'color',+d.color)}else{s.color=+d.color;s.explicitColor=true;s.on=true;render()}}
    else if(d.view){view=d.view;render()}
    else if(d.preset&&!adapter){skill().rooms.forEach((r,i)=>{if(unavailable&&i===0)return;const s=state[r.id];s.on=d.preset!=='off';if(d.preset==='on')s.level=100;if(d.preset==='evening'){s.level=31;s.color=0;s.explicitColor=false}});render();ann(t().applied)}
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

// Compact Home Assistant card. The editor and legacy offline walkthrough keep their own presentation.
const GENIE_CARD_COPY = {
  he: {home:'מפת הבית', morning:'בוקר טוב', afternoon:'צהריים טובים', evening:'ערב טוב', night:'לילה טוב', connected:'מחובר', offline:'לא מחובר', lights:'תאורה ותריסים', climate:'מיזוג', media:'מדיה', options:'עוד', rooms:'כל החדרים', loose:'תריסים ללא מיקום', off:'כבוי', on:'דולק', absent:'לא זמין', open:'פתח', stop:'עצור', close:'סגור', dismiss:'סגור חלונית', position:'אחוז פתיחה',adjustPosition:'גרור מעלה לפתיחה',positionUnknown:'אחוז הפתיחה לא ידוע', details:'פרטים נוספים',holdHelp:'לחיצה קצרה להדלקה או לכיבוי, לחיצה ארוכה לפרטים נוספים', empty:'אין פקדים זמינים לחדר הזה.', tools:'שליטה בתצוגה', floor:'בחירת קומה', level:'עוצמה', scenes:'תרחישים', lightsOn:'אורות דולקים', shuttersOpen:'תריסים פתוחים', unplaced:'לא הוגדר מיקום על המפה', shade:'תריס', unknown:'מצב לא ידוע', states:{open:'פתוח',closed:'סגור',opening:'נפתח',closing:'נסגר'}, failed:'הפעולה לא הצליחה'},
  en: {home:'Home floorplan', morning:'Good morning', afternoon:'Good afternoon', evening:'Good evening', night:'Good night', connected:'Connected', offline:'Offline', lights:'Lights and shades', climate:'Climate', media:'Media', options:'More', rooms:'All rooms', loose:'Unplaced shades', off:'Off', on:'On', absent:'Unavailable', open:'Open', stop:'Stop', close:'Close', dismiss:'Dismiss panel', position:'Open position',adjustPosition:'Slide up to open',positionUnknown:'Open position unavailable', details:'More details',holdHelp:'Short press to toggle; hold for more options', empty:'No controls are available for this room.', tools:'Display controls', floor:'Choose floor', level:'Brightness', scenes:'Scenes', lightsOn:'Lights on', shuttersOpen:'Shades open', unplaced:'No map position set', shade:'Shade', unknown:'Unknown state', states:{open:'Open',closed:'Closed',opening:'Opening',closing:'Closing'}, failed:'The action failed'},
};
const GENIE_QUICK_COPY={
 he:{title:'סצנות ותסריטים',more:'כל הפעולות',home:'חזרה לתפריט הבית',open:'פתוחים',openHint:'תריסים פתוחים לפחות חלקית, בכל הקומות'},
 en:{title:'Scenes and scripts',more:'All actions',home:'Back to Home Assistant home',open:'open',openHint:'Shades at least partly open across all floors'},
};
// Resolve legacy shortcuts without changing the saved bindings or action indices.
function genieShortcutIcon({name,icon}){
  const label=String(name).trim().toLowerCase();
  if(icon==='script'||icon==='scene'){
    if(/^(good morning|בוקר טוב)$/.test(label))return 'sun';
    if(/^(good night|לילה טוב)$/.test(label))return 'moon';
  }
  if(['shade','script','scene'].includes(icon)){
    if(/^(open (shades|blinds|shutters)|פתיחת תריסים)$/.test(label))return 'shadeOpen';
    if(/^(close (shades|blinds|shutters)|סגירת תריסים)$/.test(label))return 'shadeClosed';
  }
  return Object.hasOwn(GENIE_CARD_ICONS,icon)?icon:'scene';
}
const GENIE_CARD_ICONS = {
  sun:'<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path fill="currentColor" d="M10 3a9.2 9.2 0 1 0 11 11A8 8 0 0 1 10 3Z"/>',
  shadeOpen:'<path d="M4 21V4h16v17M4 8h16m-8 12v-9m-4 4 4-4 4 4"/>',
  shadeClosed:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 8h16M4 12h16M4 16h16"/>',
  script:'<path d="M8 5v14l12-7L8 5Z"/>',
  fan:'<circle cx="12" cy="12" r="2"/><path d="M11 10C5 5 10 1 13 4c2 2 0 5-1 6m2 2c8-1 9 5 5 7-3 1-4-3-6-5m-2 0c-2 8-9 6-9 2 0-3 5-3 8-3"/>',
  switch:'<rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="15" cy="12" r="2.5"/>',
  device:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 12h6m-3-3v6"/>',
  sensor:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/>',
  lock:'<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3m-3 4v2"/>',
  camera:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  vacuum:'<circle cx="12" cy="12" r="8"/><path d="M8 15h8m-4-7v2"/>',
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
  expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
  shrink:'<path d="M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6"/>',
  floor:'<path d="m3 8 9-5 9 5-9 5-9-5zm0 5 9 5 9-5M3 18l9 5 9-5"/>',
};
const genieCardIcon = key => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GENIE_CARD_ICONS[key]}</svg>`;
const genieCardEsc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genieCardLayout = `<main class="gc" aria-label="Genie Floorplan">
  <header class="gc-top"><div class="gc-identity"><strong id="gc-home"></strong><span id="gc-greeting"></span><span id="gc-day"></span><time id="gc-time"></time></div><div id="gc-live" class="gc-live"></div><div id="gc-categories" class="gc-categories"></div><button type="button" class="gc-more" id="gc-fullscreen" hidden></button><button type="button" class="gc-more" id="gc-more" data-open="menu" aria-haspopup="dialog">${genieCardIcon('more')}</button></header>
  <section id="gc-stage" class="gc-stage"><div id="gc-plane" class="gc-plane"><img id="art" alt=""><div class="gc-lights" id="gc-lights" aria-hidden="true"></div><div class="gc-lights" id="gc-effects" aria-hidden="true"></div><div class="gc-shutters" id="gc-shutters" aria-hidden="true"></div><div class="gc-targets" id="gc-targets"></div><div id="gc-player" hidden></div></div><nav id="gc-floors" class="gc-floors"></nav></section>
  <footer class="gc-bottom" id="gc-bottom" hidden></footer>
  <dialog class="gc-dialog" id="gc-dialog" aria-labelledby="gc-dialog-label"><div class="gc-panel"><header><h2 id="gc-dialog-label"></h2><button type="button" id="gc-dismiss" data-dismiss>${genieCardIcon('close')}</button></header><div id="gc-panel-content"></div></div></dialog>
  <p id="gc-status" class="gc-status" role="status"></p></main><dialog id="gc-viewport" aria-label="Genie Floorplan"></dialog>`;

// Keep a short, device-local history. Never persist messages, URLs, stacks or entity data.
function genieDiagnostics(on,scope){
  const partition=genieDisplayKey(scope);
  const key=partition?.replace('genie.display.v1.','genie.diagnostics.v2.');
  const legacy='genie.diagnostics.v1:'+String(scope||'default');
  let rows=[],saved=true,connected,last=Date.now(),lastError=0;
  try{
    const data=JSON.parse(key?(localStorage.getItem(key)??localStorage.getItem(legacy)??'[]'):'[]');
    if(Array.isArray(data))rows=data.slice(-99).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&typeof r[1]==='string'&&r[1].length<64);
  }catch{}
  function record(event){
    rows.push([Date.now(),event]);
    if(rows.length>100)rows.shift();
    if(!key){saved=false;return;}
    try{localStorage.setItem(key,JSON.stringify(rows));}catch{saved=false;}
  }
  const nav=performance.getEntriesByType?.('navigation')?.[0];
  const first=!window.__genieMapMounted;
  window.__genieMapMounted=true;
  record(first?(nav?.type==='reload'?'Page reload':'Page start'):'Map remounted');
  // Remove only this scope's legacy log after the first successful write.
  if(saved&&key){try{localStorage.removeItem(legacy);}catch{}}
  on(window,'pagehide',()=>record('Page hidden'));
  on(window,'pageshow',e=>{last=Date.now();if(e.persisted)record('Page restored');});
  on(document,'visibilitychange',()=>{last=Date.now();record(document.hidden?'Background':'Foreground');});
  for(const type of ['online','offline'])on(window,type,()=>record('Network '+type));
  function error(event){
    if(Date.now()-lastError<1000)return;
    lastError=Date.now();
    const name=event.error?.name;
    const kind=['TypeError','ReferenceError','RangeError','SyntaxError'].includes(name)?name:'JS error';
    const source=/genie[-_]floorplan/i.test(event.filename||'')?'Map':'Page';
    record(event.type==='error'?source+' '+kind+' L'+(Number(event.lineno)||0):'Page promise rejection');
  }
  on(window,'error',error);
  on(window,'unhandledrejection',error);
  return {
    recovery:record,
    tick(){
      const now=Date.now(),gap=now-last;
      last=now;
      if(!document.hidden&&gap>=4000)record('Timer gap '+Math.round(gap/1000)+'s');
    },
    connection(value){
      if(typeof value!=='boolean'||connected===value)return;
      connected=value;record(value?'HA connected':'HA disconnected');
    },
    action(ms,failed){if(failed||ms>=1000)record((failed?'Action failed ':'Slow action ')+Math.round(ms)+'ms');},
    slow(ms){if(ms>=250)record('Slow render '+Math.round(ms)+'ms');},
    dispose(){record('Map closed');},
    report(){
      return (saved?'':'Memory only\n')+rows.slice().reverse().map(([t,event])=>{
        const date=new Date(t);
        return date.toLocaleString('en-GB',{hour12:false})+'  '+event;
      }).join('\n');
    }
  };
}

function mountCompactGenie(root,{floors,language='en',homeName='',displayScope,adapter}) {
  const $=id=>root.getElementById(id), esc=genieCardEsc, icon=genieCardIcon;
  const c=GENIE_CARD_COPY[language]||GENIE_CARD_COPY.en, qc=GENIE_QUICK_COPY[language]||GENIE_QUICK_COPY.en, locale=language==='he'?'he-IL':'en-GB';
  const shell=$('gc-home').closest('main'), stage=$('gc-stage'), plane=$('gc-plane'), art=$('art'), dialog=$('gc-dialog');
  const controls=new AbortController(), on=(el,event,fn)=>el.addEventListener(event,fn,{signal:controls.signal});
  let floor=0, category='lights', state={}, panel=null, opener=null, last='', panelMarkup='', snapshotKey='', noticeTimer=0, drawing=false, changesPending=false, pendingCoverPosition=null, pressedLight=null, lightClick=null, overlayFloor=null, markerMarkup='', effectMarkup='', shortcutMarkup='';
  shell.lang=language;shell.dir=language==='he'?'rtl':'ltr';$('gc-home').textContent=homeName||c.home;
  $('gc-more').ariaLabel=c.options;$('gc-dismiss').ariaLabel=c.dismiss;$('gc-floors').ariaLabel=c.floor;
  const current=()=>floors[floor], itemName=(o,key)=>language==='en'&&o[`${key}En`]?o[`${key}En`]:o[key];
  const button=(label,attrs='',body=esc(label))=>`<button type="button" ${attrs}>${body}</button>`;
  const active=(entry)=>entry?.ready && (entry.position!==null ? entry.position>0 : entry.state==='open');
  const clock=()=>{const now=new Date(),h=now.getHours();$('gc-greeting').textContent=h>=5&&h<12?c.morning:h>=12&&h<17?c.afternoon:h>=17&&h<22?c.evening:c.night;$('gc-day').textContent=new Intl.DateTimeFormat(locale,{weekday:'short'}).format(now);$('gc-time').textContent=new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit',hour12:false}).format(now);$('gc-time').dateTime=now.toISOString()};
  const diagnostics=genieDiagnostics(on,displayScope);
  const diagnosticTitle=language==='he'?'יומן אבחון':'Diagnostics';
  const playerBox=$('gc-player'), minimized=new Map(), recentPlayer=new Map();
  const musicText=language==='he'
    ? ['מתנגן עכשיו','מוזיקה','הקודם','הפעל','השהה','הבא','כווץ נגן','הרחב נגן','לא זמין','מושהה']
    : ['Now playing','Music','Previous','Play','Pause','Next','Collapse player','Expand player','Unavailable','Paused'];
  const musicPaths={previous:'M5 5h2v14H5zM19 5 8 12l11 7z',next:'M17 5h2v14h-2zM5 5l11 7-11 7z',play:'M6 4v16l14-8z',pause:'M5 4h5v16H5zm9 0h5v16h-5z',less:'M5 11h14v2H5z',more:'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z'};
  const musicIcon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+musicPaths[k]+'"/></svg>';
  let playerHTML='',progressRows=[];
  function progress(){
    for(const {node,m} of progressRows){
      const elapsed=m.status==='playing'&&m.updated?Math.max(0,(Date.now()-m.updated)/1000):0;
      node.style.transform='scaleX('+Math.min(1,(m.position+elapsed)/m.duration)+')';
    }
  }
  const searchText=language==='he'
    ? ['חיפוש שירים','שם שיר או אמן','חיפוש','מחפש…','לא נמצאו שירים','החיפוש נכשל. נסו שוב','לא ניתן לנגן את השיר','טוען שיר…']
    : ['Search songs','Song or artist','Search','Searching…','No songs found','Search failed. Try again','Could not play this song','Loading track…'];
  const glass='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.6"/><path d="m15 15 6 6"/></svg>';
  function openSearch(i,source){
    const p=current().placements[i],x=state.placements?.[p?.id];
    if(!state.online||!x?.available||!x.music?.searchable)return;
    open({kind:'search',p,key:x.key,items:[],seq:0},source);
    $('np-query').focus({preventScroll:true});
  }
  function searchValid(s){
    return panel===s&&dialog.open&&!controls.signal.aborted;
  }
  function showMatches(s){
    $('np-results').innerHTML=s.items.map((item,i)=>button('',`data-song="${i}"`,'<bdi>'+esc(item.title)+'</bdi>'+musicIcon('play'))).join('');
  }
  async function searchSongs(s){
    if(s.busy||!searchValid(s))return;
    const query=$('np-query').value.trim(),seq=++s.seq;
    s.items=[];showMatches(s);
    $('np-message').textContent=query?searchText[3]:'';
    if(!query)return;
    try{
      const items=await adapter.search(s.p,s.key,query);
      if(!searchValid(s)||seq!==s.seq)return;
      s.items=items;showMatches(s);
      $('np-message').textContent=items.length?'':searchText[4];
    }catch{
      if(searchValid(s)&&seq===s.seq)$('np-message').textContent=searchText[5];
    }
  }
  function queueSearch(s,delay){
    clearTimeout(s.timer);
    s.seq++;s.items=[];showMatches(s);
    $('np-message').textContent='';
    if(delay)s.timer=setTimeout(()=>searchSongs(s),delay);
    else searchSongs(s);
  }
  on(root,'input',e=>{
    if(panel?.kind==='search'&&e.target.id==='np-query'&&!panel.busy)queueSearch(panel,500);
  });
  on(root,'submit',e=>{
    if(panel?.kind!=='search'||e.target.id!=='np-form')return;
    e.preventDefault();if(!panel.busy)queueSearch(panel,0);
  });
  async function chooseSong(s,i){
    const item=s.items[i];if(!item||s.busy)return;
    s.busy=true;
    $('np-query').readOnly=true;
    $('np-message').textContent=searchText[7];
    try{
      await adapter.playSong(s.p,s.key,item);
      if(searchValid(s))dialog.close();
    }catch{
      if(searchValid(s)){
        s.busy=false;$('np-query').readOnly=false;
        $('np-message').textContent=searchText[6];
      }
    }
  }
  function paintPlayer(f){
    const seen=new Set(), players=[];
    if(f.nowPlaying)f.placements.forEach((p,i)=>{
      const x=state.placements?.[p.id];
      if(!x?.music||seen.has(x.key))return;
      players.push({p,i,x,m:x.music,ready:state.online&&x.available});
      seen.add(x.key);
    });
    playerBox.hidden=!players.length;
    if(!players.length){progressRows=[];playerHTML='';playerBox.replaceChildren();return;}
    const liveRows=players.filter(r=>r.ready&&['playing','buffering'].includes(r.m.status));
    const lastUsed=players.find(r=>r.ready&&r.p.id===recentPlayer.get(f.id));
    const rows=liveRows.length?liveRows:[lastUsed||players.find(r=>r.ready&&r.m.status==='paused')||players.find(r=>r.ready)||players[0]];
    recentPlayer.set(f.id,rows[0].p.id);
    const small=minimized.get(f.id)??(stage.clientWidth<540);
    playerBox.classList.toggle('mini',small);
    playerBox.classList.toggle('duet',!small&&rows.length>1);
    playerBox.style.setProperty('--nx',f.nowPlaying[0]+'%');
    playerBox.style.setProperty('--ny',f.nowPlaying[1]+'%');
    const toggle=button('',`class="np-size" data-np-size aria-label="${musicText[small?7:6]}" aria-expanded="${!small}"`,musicIcon(small?'more':'less'));
    const visible=small?rows.slice(0,1):rows;
    const markup=toggle+visible.map(({p,i,m,ready})=>{
      const playing=m.status==='playing',show=ready&&['playing','paused','buffering'].includes(m.status);
      const title=!ready?musicText[8]:show&&m.title?m.title:musicText[playing?0:1];
      const artist=show?m.artist:'';
      const label=esc([p.name,title,artist].filter(Boolean).join(' · '));
      const art=show&&m.art?'<img alt="" loading="lazy" src="'+esc(m.art)+'">':'';
      const control=(cmd,index,flag)=>button('',`aria-label="${musicText[index]} · ${esc(p.name)}" data-np="${cmd}" data-player="${i}" ${ready&&(m.flags&flag)?'':'disabled'}`,musicIcon(cmd));
      const meta='<span class="np-art"><span>♫</span>'+art+'</span><span class="np-text"><bdi class="np-room">'+esc(p.name)+(show&&!playing&&m.status==='paused'?' · '+musicText[9]:'')+'</bdi><bdi class="np-track">'+esc(title)+'</bdi>'+(artist?'<bdi class="np-artist">'+esc(artist)+'</bdi>':'')+'</span>';
      const lens=m.searchable&&adapter.search?button('',`class="np-search" data-search-player="${i}" aria-label="${searchText[0]} · ${esc(p.name)}" aria-haspopup="dialog" ${ready?'':'disabled'}`,glass):'';
      return '<div class="np-row">'+lens+button('',`class="np-info" data-placement="${i}" aria-label="${label}" ${ready?'':'disabled'}`,meta)+
        (small?'':'<div class="np-actions">'+control('previous',2,16)+
        (playing?control('pause',4,1):control('play',3,16384))+control('next',5,32)+'</div>')+
        (show&&m.duration>0&&m.position!==null?'<span class="np-meter"><i data-meter="'+i+'"></i></span>':'')+'</div>';
    }).join('');
    if(markup!==playerHTML){
      playerBox.innerHTML=markup;playerHTML=markup;
      for(const img of playerBox.querySelectorAll('img'))img.onerror=()=>img.remove();
    }
    progressRows=visible.map(({i,m})=>({node:playerBox.querySelector('[data-meter="'+i+'"]'),m})).filter(r=>r.node);
    progress();
  }
  const timer=setInterval(()=>{diagnostics.tick();progress();clock();},1000);clock();
  let display;
  function fit(){
    const ratio=art.naturalWidth/art.naturalHeight;
    if(!ratio||!Number.isFinite(ratio))return;
    shell.style.setProperty('--gc-image-ratio',String(ratio));
    const rect=stage.getBoundingClientRect(), overlay=shell.hasAttribute('data-gc-wall')||Boolean(shell.dataset.gcView);
    const f=current(), candidates=[...f.rooms.map(r=>[r.x,r.y]),...placed().map(genieShutterControl),...f.placements.map(p=>[p.x,p.y])];
    const topHeight=overlay?shell.querySelector('.gc-top').offsetHeight:0, bottomHeight=overlay?$('gc-bottom').offsetHeight:0;
    const rawHeight=Math.min(rect.width/ratio,rect.height), rawY=(rect.height-rawHeight)/2;
    // Edge pins must not disappear under the bars. Reserve only the relevant band,
    // and keep that space when the bars fade, so the target never moves on a wake tap.
    const nearTop=topHeight>0&&candidates.some(([,y])=>rawY+y/100*rawHeight-22<topHeight);
    const nearBottom=bottomHeight>0&&candidates.some(([,y])=>rawY+y/100*rawHeight+22>rect.height-bottomHeight);
    const topInset=nearTop?topHeight+22:0,bottomInset=nearBottom?bottomHeight+22:0;
    const w=Math.min(rect.width,Math.max(0,rect.height-topInset-bottomInset)*ratio), shift=(topInset-bottomInset)/2;
    plane.style.width=`${w}px`;plane.style.height=`${w/ratio}px`;plane.style.transform=shift?`translateY(${shift}px)`:'';
    playerBox.classList.toggle("np-narrow",w<840);
    const rail=$('gc-floors');if(rail.hidden)return;const railX=(rect.width-w)/2+Math.min(8,w/45);rail.style.left=`${railX}px`;rail.classList.remove('gc-compact-rail');const railWidth=rail.offsetWidth, railHeight=rail.offsetHeight;
    const offsetX=(rect.width-w)/2, offsetY=(rect.height-w/ratio)/2+shift;
    const minY=topHeight+6, bottomPad=bottomHeight+6;
    const bands=[(rect.height-railHeight)/2,minY,rect.height-railHeight-bottomPad];
    const fits=y=>y>=(overlay?minY:0)&&(!overlay||y+railHeight<=rect.height-bottomPad)&&candidates.every(([x,o])=>offsetX+x/100*w>railX+railWidth+22||offsetY+o/100*w/ratio+23<y||offsetY+o/100*w/ratio-23>y+railHeight);
    const safe=bands.find(fits);
    rail.classList.toggle('gc-compact-rail',safe===undefined);
    const collapsed=rail.offsetHeight, small=[minY,rect.height-collapsed-bottomPad,(rect.height-collapsed)/2].find(y=>y>=(overlay?minY:0)&&(!overlay||y+collapsed<=rect.height-bottomPad)&&candidates.every(([x,o])=>offsetX+x/100*w>railX+rail.offsetWidth+22||offsetY+o/100*w/ratio+23<y||offsetY+o/100*w/ratio-23>y+collapsed));
    rail.style.top=`${safe??small??minY}px`;
  }
  const observer=new ResizeObserver(fit);observer.observe(stage);on(art,'load',fit);
  function counts(){
    const lights=new Map(), covers=new Map();
    for(const f of floors){
      for(const r of f.rooms){const x=state.rooms?.[r.id];if(x?.key&&x.kind!=='fan')lights.set(x.key,x);}
      for(const p of f.placements){const x=state.placements?.[p.id];if(x?.kind==='light')lights.set(x.key,x);}
      for(const s of f.shutters){const x=state.shutters?.[s.id];if(x?.key)covers.set(x.key,x);}
      for(const x of state.unplaced?.[f.id]||[])covers.set(x.key,x);
    }
    const count=(name,kind,amount,caption='')=>{
      const num=state.online?amount:'–';
      return `<span class="gc-count" data-count="${kind}" ${kind==='light'&&state.online&&amount?'data-lit':''} title="${esc(name)}" aria-label="${esc(name)}: ${num}">${icon(kind)}<bdi>${num}</bdi>${caption?`<span aria-hidden="true">${esc(caption)}</span>`:''}</span>`;
    };
    return count(c.lightsOn,'light',[...lights.values()].filter(x=>x.available&&x.on).length)+count(qc.openHint,'shade',[...covers.values()].filter(active).length,qc.open);
  }
  const categories=()=>['lights','climate','media'].filter(k=>k==='lights'||current().rooms.some(r=>state.rooms?.[r.id]?.devices.some(d=>d.domain===(k==='climate'?'climate':'media_player'))));
  const placed=()=>current().shutters.filter(s=>state.shutters?.[s.id]);
  const loose=()=>state.unplaced?.[current().id]||[];
  const categoryButtons=()=>categories().map(k=>button(c[k],`class="gc-choice" data-category="${k}" aria-pressed="${category===k}"`,esc(c[k]))).join('');
  const point=(x,y)=>`--gx:${x}%;--gy:${y}%`;
  const fanEffect=(x,y)=>`<span class="gc-fan-effect" style="${point(x,y)}">${icon('fan')}</span>`;
  const isFan=s=>s?.kind==='fan'||s?.domain==='fan';
  const fanOn=s=>state.online&&s?.available&&s.on&&isFan(s);
  const deviceFanEffect=(s,x,y,fx,fy)=>fanOn(s)&&(x!==fx||y!==fy)?fanEffect(fx,fy):'';
  const powered=(s,on)=>!state.online||!s.available?'is-unavailable':on?'is-on':'';
  const fanClass=(fan,glyph)=>fan&&glyph==='fan'?' is-spinning-fan':'';
  const markerGlyph=(glyph,fan)=>icon(glyph)+(fan&&glyph!=='fan'?`<span class="gc-fan-badge" aria-hidden="true">${icon('fan')}</span>`:'');
  const marker=(name,kind,pos,open,key,visual='',extra='',fan=false)=>button(name,`class="gc-marker ${visual}${fanClass(fan,kind)}" style="${pos}" data-open="${open}" data-key="${key}" aria-label="${esc(name)}" ${extra||`aria-haspopup="dialog" title="${esc(name)}"`}`,markerGlyph(kind,fan));
  const nameHint=name=>`${name}: ${c.holdHelp}`;
  const advanced=s=>Boolean(s&&(s.dimmer||s.rgb||s.devices?.length));
  function renderRoomLights(f){
    const layer=$('gc-lights');
    if(overlayFloor!==f.id){overlayFloor=f.id;layer.replaceChildren(...f.rooms.map(r=>genieMask(r.id,r.mask)));}
    [...layer.querySelectorAll('[data-room-mask]')].forEach((n,i)=>{const s=state.rooms?.[f.rooms[i].id];const known=state.online&&s?.available&&s.kind!=='fan';geniePaintMask(n,known?(s.on?'on':'off'):'unknown',s?.rgb?s.actualRgb:null);});genieShadows(layer);
  }
  function coverText(x){if(!state.online||!x?.ready)return c.absent;const s=c.states[x.state]||c.unknown;return x.position===null?s:`${s} · ${x.position}%`}
  function open(next,source){
    const first=!dialog.open;if(first)opener=source;
    panel=next;renderPanel();if(first)dialog.showModal();display.wake();$('gc-dismiss').focus({preventScroll:true});
  }
  function shortcutButton(s,i){
    const key=genieShortcutIcon(s);
    const group=['sun','moon'].includes(key)?'day':['shadeOpen','shadeClosed'].includes(key)?'shade':'other';
    return button(s.name,`data-icon="${key}" data-group="${group}" data-scene="${i}" aria-haspopup="dialog" aria-label="${esc(s.name)}" title="${esc(s.name)}" ${s.available&&state.online?'':'disabled'}`,icon(key)+`<bdi>${esc(s.name)}</bdi>`);
  }
  function validShortcut(p){
    const item=state.scenes?.[current().id]?.[p.index];
    return state.online&&current().id===p.floorId&&item?.available&&item.key===p.key&&item.name===p.name;
  }
  function renderPanel(){
    if(!panel)return;
    const previous=root.activeElement?.id, content=$('gc-panel-content');let heading='', html='';
    if(panel.kind==='search'){
      heading=searchText[0]+' · '+panel.p.name;
      html=`<form id="np-form"><input id="np-query" type="search" dir="auto" maxlength="160" autocomplete="off" enterkeyhint="search" aria-label="${searchText[1]}" placeholder="${searchText[1]}"><button type="submit" aria-label="${searchText[2]}">${glass}</button></form><div role="status" id="np-message"></div><div class="gc-rows" id="np-results"></div>`;
      panelMarkup='';
    }else if(panel.kind==='diagnostics'){
      heading=diagnosticTitle;
      html='<pre dir="ltr" style="white-space:pre-wrap;text-align:left;user-select:text;-webkit-user-select:text;font:13px/1.6 monospace">'+esc(diagnostics.report())+'</pre>';
    }else if(panel.kind==='display'){heading=display.copy.title;html=display.settings();}
    else if(panel.kind==='floors'){
      heading=c.floor;html=`<div class="gc-rows">${floors.map((f,i)=>button(itemName(f,'label'),`data-floor="${i}" aria-current="${i===floor?'true':'false'}"`)).join('')}</div>`;
    }else if(panel.kind==='confirmShortcut'){
      const he=language==='he';
      heading=he?`האם להפעיל תרחיש ״${panel.name}״?`:`Run “${panel.name}”?`;
      const valid=validShortcut(panel);
      html=(valid?'':`<p>${esc(c.absent)}</p>`)+`<div class="gc-rows">
        ${button(he?'ביטול':'Cancel','id="gc-cancel-shortcut" data-dismiss')}
        ${button(he?'הפעל':'Run',`id="gc-run-shortcut" data-run-shortcut ${valid?'':'disabled'}`)}
      </div>`;
    }else if(panel.kind==='shortcuts'){
      heading=qc.title;html=`<div class="gc-rows gc-shortcut-list">${(state.scenes?.[current().id]||[]).map(shortcutButton).join('')}</div>`;
    }else if(panel.kind==='menu'){
      const groups=loose();heading=c.tools;
      html=`<div class="gc-rows">${adapter.home?button(qc.home,'id="gc-return-home" data-home'): ''}<button type="button" id="gc-display-settings">${display.copy.title}</button><button type="button" data-open="diagnostics">${diagnosticTitle}</button>${floors.length>1?button(c.floor,'data-open="floors"'):''}</div><p class="gc-menu-clock">${esc($('gc-greeting').textContent)} · ${esc($('gc-day').textContent)} · <bdi>${esc($('gc-time').textContent)}</bdi></p><div class="gc-menu-categories">${categoryButtons()}</div><h3>${c.rooms}</h3><div class="gc-rows">${current().rooms.map((r,i)=>button(itemName(r,'name'),`data-open="room" data-key="${i}"`)).join('')}</div>${groups.length?`<h3>${c.loose}</h3><div class="gc-rows">${groups.map((x,i)=>button(x.name,`data-open="loose" data-key="${i}"`,`${esc(x.name)} <bdi>${esc(coverText(x))}</bdi>`)).join('')}</div>`:''}`;
    } else if(panel.kind==='cover'||panel.kind==='loose'){
      const s=placed()[panel.index], looseCover=panel.kind==='loose';
      const x=looseCover?loose()[panel.index]:s&&state.shutters?.[s.id];
      heading=looseCover?(x?.name||c.shade):s?itemName(s,'name'):c.shade;
      const ready=state.online&&x?.ready, reported=ready?x.position:null;
      const pending=targets.get(x?.key);
      const shown=pending?.value??reported;
      const adjustable=reported!==null&&Boolean(x.features&4);
      const buttons=ready?[['open',1,'coverUp'],['stop',8,'coverStop'],['close',2,'coverDown']].filter(([,flag])=>x.features&flag):[];
      const status=ready?c.states[x.state]||c.unknown:c.absent;
      const position=reported===null?'':`<div class="gc-cover-position" id="gc-cover-position" style="--gc-closed:${100-shown}%" data-adjustable="${adjustable}">
        <div class="gc-cover-readout"><span id="gc-position-label">${c.position}</span><output id="gc-range-value" ${adjustable?'for="gc-cover-range"':''}><bdi>${shown}%</bdi></output>${adjustable?`<small id="gc-position-help">${c.adjustPosition}</small>`:''}</div>
        <div class="gc-cover-window"><div class="gc-cover-glass" aria-hidden="true"><div class="gc-cover-curtain"></div>${adjustable?'<div class="gc-cover-handle"></div>':''}</div>
        ${adjustable?`<input id="gc-cover-range" aria-labelledby="gc-position-label" aria-describedby="gc-position-help" aria-valuetext="${shown}%" type="range" min="0" max="100" value="${shown}" data-reported="${shown}">`:''}</div>
      </div>`;
      html=`<p class="gc-entity-state gc-cover-state">${pending?esc(language==='he'?`יעד ${shown}% · דיווח אחרון ${reported}%`:`Target ${shown}% · Last reported ${reported}%`):esc(status)}</p>${looseCover?`<p class="gc-hint">${c.unplaced}</p>`:''}${position}${ready&&reported===null&&(x.features&4)?`<p class="gc-hint">${c.positionUnknown}</p>`:''}${buttons.length?`<div class="gc-cover-actions" role="group" aria-label="${c.shade}">${buttons.map(([a,,glyph])=>button(c[a],`id="gc-${a}" data-cover-action="${a}" aria-label="${c[a]}" title="${c[a]}"`,icon(glyph))).join('')}</div>`:''}`;
    } else {
      const r=current().rooms[panel.index], s=state.rooms?.[r?.id], domain=panel.kind==='climate'?'climate':panel.kind==='media'?'media_player':'';
      heading=r?itemName(r,'name'):c.rooms;
      const choices=(s?.devices||[]).map((d,i)=>({d,i})).filter(({d})=>!domain||d.domain===domain);
      html=`${s?.configured&&!domain?`<p class="gc-entity-state">${state.online&&s.available?(s.on?c.on:c.off):c.absent}</p>${state.online&&s.available?`<div class="gc-controls">${button(s.on?c.off:c.on,'id="gc-light-toggle" data-light="toggle"')}</div>${s.dimmer?`<label class="gc-slider">${c.level}<input id="gc-light-range" type="range" min="1" max="100" value="${s.level}"><output id="gc-range-value">${s.level}%</output></label>`:''}${s.rgb?`<div class="gc-controls">${GENIE_SHADES.map(([name,color],i)=>button(UI[language][name],`aria-pressed="${s.color===i}" data-color="${i}" class="gc-color" style="--gc-swatch:${color}"`,esc(UI[language][name]))).join('')}</div>`:''}`:''}`:''}${choices.length?`<div class="gc-rows">${choices.map(({d,i})=>['sensor','binary_sensor','cover'].includes(d.domain)?`<p>${esc(d.name)} <bdi>${esc(state.online&&d.available?d.state:c.absent)}</bdi></p>`:button(d.name,`data-device="${i}" ${state.online&&d.available?'':'disabled'}`,`${esc(d.name)} <bdi>${esc(state.online&&d.available?d.state:c.absent)}</bdi>`)).join('')}</div>`:s?.configured&&!domain?'':`<p>${c.empty}</p>`}`;
    }
    $('gc-dialog-label').textContent=heading;
    if(panelMarkup!==html){panelMarkup=html;content.innerHTML=html;if(previous&&$(previous))$(previous).focus({preventScroll:true});}
  }
  function renderMarkers(f){
    if(category!=='lights'){
      const domain=category==='climate'?'climate':'media_player';
      return f.rooms.map((r,i)=>{
        const matches=state.rooms?.[r.id]?.devices.filter(d=>d.domain===domain)||[];
        if(!matches.length)return '';
        return marker(itemName(r,'name'),category,point(r.x,r.y),category,i,
          powered({available:matches.some(d=>d.available)},matches.some(d=>d.available&&d.active)));
      }).join('');
    }
    const rooms=f.rooms.map((r,i)=>{
      const x=state.rooms?.[r.id];if(!x?.configured)return '';
      const name=itemName(r,'name'), canUse=state.online&&x.available, hasAdvanced=advanced(x);
      return marker(name,r.icon||(isFan(x)?'fan':'light'),point(r.x,r.y),'room',i,powered(x,x.on),
        `data-tap-light aria-pressed="${canUse&&x.on===true}" aria-disabled="${!canUse}" title="${esc(hasAdvanced?nameHint(name):name)}" ${hasAdvanced?'aria-haspopup="dialog" aria-keyshortcuts="Shift+F10 Alt+Enter"':''}`,fanOn(x));
    }).join('');
    const shutters=placed().map((s,i)=>{
      const x=state.shutters[s.id];
      return marker(itemName(s,'name'),s.icon||'shade',point(...genieShutterControl(s)),'cover',i,
        active(x)&&state.online?'is-open':!state.online||!x.ready?'is-unavailable':'');
    }).join('');
    const placements=f.placements.map((p,i)=>{
      const x=state.placements?.[p.id];if(!x)return '';
      const canUse=state.online&&x.available, fan=fanOn(x);
      const visual=powered(x,x.active)|| (canUse&&x.domain==='binary_sensor'&&x.on?'is-open':'');
      return button(p.name,`class="gc-marker ${visual}${fanClass(fan,p.icon)}" data-placement="${i}" ${['light','switch','fan'].includes(x.domain)?`data-tap-light aria-pressed="${canUse&&x.on===true}" ${x.advanced?'aria-haspopup="dialog" aria-keyshortcuts="Shift+F10 Alt+Enter"':''}`:''} style="${point(p.x,p.y)}" aria-label="${esc(p.name)}" title="${esc(x.advanced?nameHint(p.name):p.name)}" ${canUse?'':'disabled'}`,markerGlyph(p.icon,fan));
    }).join('');
    return rooms+shutters+placements;
  }
  function render(){
    const start=performance.now();
    try{return renderMap();}finally{diagnostics.slow(performance.now()-start);}
  }
  function renderMap(){
    const f=current(), focused=root.activeElement?.dataset||{};
    if(!categories().includes(category))category='lights';
    const status=state.online?c.connected:c.offline;
    $('gc-live').innerHTML=`<span class="gc-network ${state.online?'up':''}" title="${status}" aria-label="${status}"><i></i><span>${status}</span></span>${counts()}`;
    $('gc-categories').innerHTML=categoryButtons();
    if(last!==f.id){last=f.id;art.src=f.src;art.alt=itemName(f,'label');stage.setAttribute('aria-label',art.alt);}
    $('gc-floors').innerHTML=floors.map((x,i)=>button(itemName(x,'label'),`data-floor="${i}" aria-label="${esc(itemName(x,'label'))}" aria-current="${i===floor?'true':'false'}" title="${esc(itemName(x,'label'))}"`,String(i+1))).join('')+button(c.floor,`class="gc-rail-menu" data-open="floors" aria-haspopup="dialog" aria-label="${esc(c.floor)}" title="${esc(c.floor)}"`,icon('floor')+`<bdi>${floor+1}</bdi>`);
    renderRoomLights(f);
    const effects=f.rooms.map(r=>deviceFanEffect(state.rooms?.[r.id],r.x,r.y,r.fx??r.x,r.fy??r.y)).join('')+
      f.placements.map(p=>deviceFanEffect(state.placements?.[p.id],p.x,p.y,...p.effect)).join('');
    if(effectMarkup!==effects){effectMarkup=effects;$('gc-effects').innerHTML=effects;}
    $('gc-shutters').innerHTML=placed().map(s=>{const x=state.shutters[s.id], known=state.online&&x.ready&&x.position!==null;if(s.endpoints){const [[x1,y1],[x2,y2]]=s.endpoints, line=`x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" vector-effect="non-scaling-stroke"`;return `<svg class="gc-shade-line" data-known="${known}" viewBox="0 0 100 100" preserveAspectRatio="none"><line ${line} class="gc-shade-base"/><line ${line} class="gc-shade-fill" pathLength="100" stroke-dasharray="${known?100-x.position:0} 100"/></svg>`;}return `<span class="gc-slat" data-known="${known}" style="${point(s.x,s.y)};width:${s.width}%;height:${s.height}%;--gc-closure:${known?1-x.position/100:0}"></span>`}).join('');
    // Passive updates that do not change a marker must not restart its rotation.
    const markers=renderMarkers(f);
    paintPlayer(f);
    if(markerMarkup!==markers){markerMarkup=markers;$('gc-targets').innerHTML=markers;}
    const footer=$('gc-bottom'), scenes=state.scenes?.[f.id]||[];footer.hidden=!scenes.length;footer.ariaLabel=qc.title;
    footer.dataset.count=scenes.length;
    const footerMarkup=scenes.map(shortcutButton).join('')+(scenes.length>2?button(qc.more,`class="gc-more-actions" data-open="shortcuts" aria-haspopup="dialog" aria-label="${esc(qc.more)}" title="${esc(qc.more)}"`,icon('more')):'');
    if(shortcutMarkup!==footerMarkup){shortcutMarkup=footerMarkup;footer.innerHTML=footerMarkup;}
    if(dialog.open&&!['display','search'].includes(panel?.kind))renderPanel();fit();
    if(!dialog.open){
      if(focused.floor!==undefined)$('gc-floors').querySelector($('gc-floors').classList.contains('gc-compact-rail')?'.gc-rail-menu':`[data-floor="${focused.floor}"]`)?.focus({preventScroll:true});
      else if(focused.open&&focused.key!==undefined)$('gc-targets').querySelector(`[data-open="${focused.open}"][data-key="${focused.key}"]`)?.focus({preventScroll:true});
      else if(focused.placement!==undefined)$('gc-targets').querySelector(`[data-placement="${focused.placement}"]`)?.focus({preventScroll:true});
      else if(focused.scene!==undefined)$('gc-bottom').querySelector(`[data-scene="${focused.scene}"]`)?.focus({preventScroll:true});
      else if(focused.open==='shortcuts')$('gc-bottom').querySelector('.gc-more-actions')?.focus({preventScroll:true});
      else if(focused.category)$('gc-categories').querySelector(`[data-category="${focused.category}"]`)?.focus({preventScroll:true});
    }
  }
  function selectFloor(i){if(i===floor){if(dialog.open)dialog.close();return;}floor=i;if(dialog.open)dialog.close();render();$('gc-floors').querySelector($('gc-floors').classList.contains('gc-compact-rail')?'.gc-rail-menu':`[data-floor="${i}"]`)?.focus({preventScroll:true});}
  function action(fn){const start=performance.now();Promise.resolve().then(fn).then(()=>{if(!controls.signal.aborted)diagnostics.action(performance.now()-start,false);}).catch(()=>{if(controls.signal.aborted)return;diagnostics.action(performance.now()-start,true);const status=$('gc-status');if(!status)return;status.textContent=c.failed;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{status.textContent=''},3500)});}
  const targets=new Map();
  function clearTarget(id){
    clearTimeout(targets.get(id)?.timeout);
    targets.delete(id);
  }
  function refreshTarget(){
    if(drawing)changesPending=true;
    else if(dialog.open&&['cover','loose'].includes(panel?.kind))renderPanel();
  }
  function coverAction(a,v){
    if(!panel||!state.online)return;
    const target=panel.kind==='loose'?loose()[panel.index]:placed()[panel.index];
    if(!target)return;
    const id=panel.kind==='loose'?target.key:state.shutters?.[target.id]?.key;
    if(!id)return;
    clearTarget(id);
    const pending={value:v};
    function rollback(){
      if(targets.get(id)!==pending)return;
      clearTarget(id);
      refreshTarget();
    }
    if(a==='position'){
      pending.timeout=setTimeout(rollback,60000);
      targets.set(id,pending);
    }
    refreshTarget();
    action(async()=>{try{await adapter.cover(id,a,v);}catch(error){rollback();throw error;}});
  }
  const lightPressTarget=e=>e.composedPath().find(n=>n?.matches?.('button[data-tap-light]'));
  function lightGesture(b,held){
    if(b.dataset.placement!==undefined){const p=current().placements[+b.dataset.placement],s=state.placements?.[p?.id];if(state.online&&s?.available&&(!held||s.advanced))action(()=>adapter.placement(p,held?'advanced':'toggle'));return;}
    const i=+b.dataset.key,r=current().rooms[i],s=state.rooms?.[r?.id];
    if(held){if(advanced(s))open({kind:'room',index:i},b);}else if(r&&state.online&&s?.available)action(()=>adapter.light(r,'toggle'));
  }
  const endLightPress=(e,cancel=false)=>{
    const p=pressedLight;if(!p||p.id!==e.pointerId)return;pressedLight=null;
    const rect=p.button.getBoundingClientRect(), inside=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom;
    lightClick={button:p.button,t:performance.now(),cancel:cancel||p.moved||!inside,long:performance.now()-p.t>=500};
    if(!lightClick.cancel)lightGesture(p.button,lightClick.long);
    if(changesPending&&!drawing){changesPending=false;requestAnimationFrame(()=>{if(!pressedLight)render();else changesPending=true;});}
  };
  on(root,'pointerdown',e=>{const b=lightPressTarget(e);if(!b||e.button!==0||e.isPrimary===false)return;lightClick=null;pressedLight={button:b,id:e.pointerId,t:performance.now(),x:e.clientX,y:e.clientY,moved:false};});
  on(window,'pointermove',e=>{const p=pressedLight;if(p&&p.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>10)p.moved=true;});
  on(window,'pointerup',e=>endLightPress(e));on(window,'pointercancel',e=>endLightPress(e,true));
  on(root,'contextmenu',e=>{if(lightPressTarget(e))e.preventDefault();});
  on(root,'keydown',e=>{const b=lightPressTarget(e);if(!b||!(e.key==='F10'&&e.shiftKey||e.key==='Enter'&&e.altKey||e.key==='ContextMenu'))return;e.preventDefault();lightGesture(b,true);});
  on(root,'click',e=>{
    const b=e.target.closest('button'), d=b?.dataset;if(!d||!shell.contains(b))return;
    if(d.searchPlayer!==undefined){openSearch(+d.searchPlayer,b);return;}
    if(d.song!==undefined&&panel?.kind==='search'){chooseSong(panel,+d.song);return;}
    if(d.npSize!==undefined){
      minimized.set(current().id,!playerBox.classList.contains('mini'));paintPlayer(current());
      playerBox.querySelector('.np-size')?.focus({preventScroll:true});return;
    }
    if(d.np!==undefined){
      const p=current().placements[+d.player];
      if(p&&!b.disabled&&state.online)action(()=>adapter.placement(p,d.np));
      return;
    }
    if(d.floor!==undefined)selectFloor(+d.floor);
    else if(d.tapLight!==undefined){
      if(e.detail>0)return; // Pointer release already handled; click is the keyboard/AT path.
      lightGesture(b,false);
    }
    else if(d.home!==undefined&&adapter.home){action(async()=>{await display.closeFullscreen();adapter.home();});}
    else if(d.open)open({kind:d.open,index:+d.key},b);
    else if(d.dismiss!==undefined)dialog.close();
    else if(d.category){category=d.category;if(dialog.open)dialog.close();render();}
    else if(d.coverAction)coverAction(d.coverAction);
    else if(d.light||d.color!==undefined){const r=current().rooms[panel?.index];if(r)action(()=>adapter.light(r,d.light||'color',+d.color));}
    else if(d.device!==undefined){const r=current().rooms[panel?.index];if(r){dialog.close();adapter.device(r,+d.device);}}
    else if(d.placement!==undefined){const p=current().placements[+d.placement];if(p)action(()=>adapter.placement(p));}
    else if(d.scene!==undefined&&!b.disabled){
      const index=Number(d.scene),floorId=current().id,item=state.scenes?.[floorId]?.[index];
      if(item?.available&&state.online)open({kind:'confirmShortcut',index,floorId,key:item.key,name:item.name},b);
    }
    else if(d.runShortcut!==undefined&&dialog.open&&panel?.kind==='confirmShortcut'&&validShortcut(panel)){
      const confirmed=panel,f=current();
      dialog.close();
      action(()=>validShortcut(confirmed)&&adapter.scene(f,confirmed.index));
    }
  });
  on($('gc-floors'),'keydown',e=>{const target={ArrowUp:(floor+floors.length-1)%floors.length,ArrowDown:(floor+1)%floors.length,Home:0,End:floors.length-1}[e.key];if(target!==undefined){e.preventDefault();selectFloor(target);}});
  function paintCover(range){const value=range.value+'%';$('gc-cover-position')?.style.setProperty('--gc-closed',`${100-Number(range.value)}%`);$('gc-range-value').textContent=value;range.setAttribute('aria-valuetext',value);}
  on(root,'input',e=>{if(e.target.id==='gc-cover-range')paintCover(e.target);if(e.target.id==='gc-light-range')$('gc-range-value').textContent=e.target.value+'%'});
  on(root,'pointerdown',e=>{if(['gc-cover-range','gc-light-range'].includes(e.target.id))drawing=true;});
  function requestPosition(range,value){if(value!==Number(range.dataset.reported))coverAction('position',value);}
  // Range keyboard behavior varies with writing-mode and direction across engines.
  on(root,'keydown',e=>{const range=e.target;if(range.id!=='gc-cover-range'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const current=Number(range.value), value={ArrowUp:current+1,ArrowRight:current+1,ArrowDown:current-1,ArrowLeft:current-1,PageUp:current+10,PageDown:current-10,Home:0,End:100}[e.key];if(value===undefined)return;e.preventDefault();requestPosition(range,Math.max(0,Math.min(100,value)));});
  const release=()=>{if(drawing){drawing=false;if(changesPending){changesPending=false;requestAnimationFrame(render);}}};
  on(window,'pointerup',()=>{const slider=$('gc-cover-range');if(pendingCoverPosition!==null&&slider)requestPosition(slider,pendingCoverPosition);pendingCoverPosition=null;release();});
  on(window,'pointercancel',()=>{const slider=$('gc-cover-range');pendingCoverPosition=null;if(drawing&&slider){slider.value=slider.dataset.reported;paintCover(slider);}release();});
  on(root,'change',e=>{const value=+e.target.value;if(e.target.id==='gc-cover-range'){if(drawing)pendingCoverPosition=value;else requestPosition(e.target,value);}if(e.target.id==='gc-light-range'){const r=current().rooms[panel?.index];if(r)action(()=>adapter.light(r,'brightness',value));}});
  on(dialog,'click',e=>{if(e.target===dialog&&!(e.detail>0&&lightClick?.long&&performance.now()-lightClick.t<100))dialog.close();});
  on(dialog,'close',()=>{if(dialog.open)return;clearTimeout(panel?.timer);panel=null;const source=opener;opener=null;(source?.isConnected?source:source?.dataset.open&&$('gc-targets').querySelector(`[data-open="${source.dataset.open}"][data-key="${source.dataset.key}"]`)||(source?.dataset.open==='shortcuts'?$('gc-bottom').querySelector('.gc-more-actions'):null)||$('gc-more'))?.focus({preventScroll:true});});
  display=mountGenieDisplay(root,{shell,dialog,language,scope:displayScope,on,fit,icon,openSettings:b=>open({kind:'display'},b),activity:()=>drawing||Boolean(pressedLight)});
  render();
  return {recovery:diagnostics.recovery,offline(){this.update({...state,online:false,force:true});},closeFullscreen:()=>display.closeFullscreen(),update(next){diagnostics.connection(next.online);const key=JSON.stringify([next.rooms,next.unplaced,next.shutters,next.placements,next.scenes,next.online]);if(key===snapshotKey&&!next.force)return;snapshotKey=key;state=next;
    if(targets.size){
      const covers=[...Object.values(next.shutters||{}),...Object.values(next.unplaced||{}).flat()];
      for(const [id,pending] of targets){
        const x=covers.find(entry=>entry?.key===id);
        if(!next.online||!x?.ready||x.position==null||!(x.features&4)||x.position===pending.value)clearTarget(id);
      }
    }
    if(drawing||pressedLight)changesPending=true;else render();},dispose(){for(const id of targets.keys())clearTarget(id);clearTimeout(panel?.timer);diagnostics.dispose();clearInterval(timer);clearTimeout(noticeTimer);observer.disconnect();controls.abort();display.dispose();}};
}

const GENIE_HOME_ID = /^[a-z][a-z0-9_-]{0,63}$/;
const GENIE_ENTITY = /^(light|switch|fan|cover|climate|media_player|vacuum|camera|lock|sensor|binary_sensor|scene|script)\.[a-z0-9_]+$/;
const HA_RGB = ['xy','hs','rgb','rgbw','rgbww'];
const HA_DIM = ['brightness','color_temp','xy','hs','rgb','rgbw','rgbww','white'];
// Fallback for a Hebrew card hosted in a non-Hebrew HA session. Owner names stay unchanged.
const HA_HE_STATES={on:'פעיל',off:'כבוי',open:'פתוח',closed:'סגור',opening:'נפתח',closing:'נסגר',locked:'נעול',unlocked:'לא נעול',locking:'ננעל',unlocking:'משתחרר',jammed:'תקוע',docked:'בתחנת העגינה',cleaning:'מנקה',returning:'בדרך לתחנת העגינה',paused:'מושהה',idle:'ממתין',playing:'מנגן',buffering:'טוען',standby:'בהמתנה',heat:'חימום',cool:'קירור',heat_cool:'חימום וקירור',auto:'אוטומטי',dry:'ייבוש',fan_only:'אוורור',recording:'מקליט',streaming:'משדר',pending:'ממתין'};
const isRecord = value => value && typeof value==='object'&&!Array.isArray(value);
const entityDomain = id => typeof id==='string'&&GENIE_ENTITY.test(id)?id.split('.')[0]:null;
const live = value => typeof value?.state==='string'&&!['unknown','unavailable'].includes(value.state);
const GENIE_QUICK_ICONS = [...GENIE_PLACE_ICONS,'script','sun','moon','shadeOpen','shadeClosed'];
const quickID = entry => typeof entry==='string'?entry:entry?.entity;
const quickDomain = id => ['scene','script'].includes(entityDomain(id));
const quickReady = (id,value) => entityDomain(id)==='scene'?sceneReady(value):live(value);
function genieHomeURL(path,origin){
  const fallback=new URL('/lovelace',origin);
  let target=fallback;
  if(typeof path==='string' && /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\/?(?:[?#][^\s\\]*)?$/i.test(path)) {
    const candidate=new URL(path,origin);if(candidate.origin===origin)target=candidate;
  }
  target.searchParams.set('disable_km','');return target.pathname+target.search+target.hash;
}
const sceneReady = value => typeof value?.state==='string'&&value.state!=='unavailable';
// Power/operation is decided from raw HA states, never from translated labels.
const HA_MARKER_ACTIVE = {light:['on'],switch:['on'],fan:['on'],climate:['heat','cool','heat_cool','auto','dry','fan_only'],media_player:['on','playing','buffering'],vacuum:['cleaning','returning'],camera:['streaming','recording']};
const localHomeName = value => typeof value==='string'?value.trim().slice(0,100):'';
const percent = value => Number.isFinite(value)?Math.max(0,Math.min(100,Math.round(value))):null;

class GenieFloorplan extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._generation=0;this._retryAt=0;this._failureSince=null;this._nextPing=0;this._attempts=0;this._notice=null}
  setConfig(config){
    if(!config||typeof config.home!=='string'||!GENIE_HOME_ID.test(config.home))throw Error('Set home to a local Genie Floorplan home ID');
    if(['scene','assets','images','entities','cover','bindings'].some(key=>Object.hasOwn(config,key)))throw Error('Store the home in the Genie Floorplan integration, not in dashboard YAML');
    this._synthetic=null;this._displayLanguage=null;this._config={home:config.home,language:config.language,homeName:localHomeName(config.home_name),homePath:config.home_path};this._stop();this._connect();
  }
  _setSynthetic(config,fixture){
    this._config={language:config.language,homeName:localHomeName(config.home_name)};this._stop();this._synthetic={...fixture,bindings:{lights:config.entities||{},cover:config.cover,shutters:config.shutters||{},devices:config.devices||{},scenes:config.scenes||{}}};
    this._mount(this._synthetic);this._sync();
  }
  connectedCallback(){
    if(this._synthetic&&!this._dashboard)this._mount(this._synthetic);
    if(!this._watch){
      this._watch=new AbortController();
      const wake=()=>{if(!document.hidden){this._nextPing=0;this._watchdog();}};
      for(const [target,type] of [[window,'online'],[window,'pageshow'],[document,'visibilitychange']])target.addEventListener(type,wake,{signal:this._watch.signal});
      this._watchTimer=setInterval(()=>this._watchdog(),5000);
    }
    this._connect();
  }
  disconnectedCallback(){this._watch?.abort();this._watch=null;clearInterval(this._watchTimer);this._stop()}
  getCardSize(){return 7}
  set hass(hass){this._hass=hass;this._connect()}
  _lang(){return (this._displayLanguage||this._config?.language||this._hass?.language||'en').toLowerCase().startsWith('he')?'he':'en'}
  _message(kind){
    const he=this._lang()==='he';const text=({loading:he?'מפת הבית נטענת…':'Loading floorplan…',offline:he?'אין חיבור ל־Home Assistant.':'Home Assistant is disconnected.',denied:he?'אין לך הרשאה לצפות במפה הזאת.':'You do not have permission to view this floorplan.',missing:he?'המפה אינה זמינה. בדוק את ההגדרות המקומיות.':'Floorplan unavailable. Check the local Genie Floorplan setup.'})[kind];
    const panel=document.createElement('ha-card');panel.dir=he?'rtl':'ltr';panel.style.padding='16px';panel.setAttribute('role','status');panel.textContent=text;if(this._messageKind===kind&&this.shadowRoot.firstChild?.localName==='ha-card')return;
    this._messageKind=kind;this.shadowRoot.replaceChildren(panel);
    if(this._notice)this.shadowRoot.append(this._notice);
  }
  _cancelLoad(){this._generation++;clearTimeout(this._loadTimer);clearTimeout(this._pingTimer);this._loadTimer=null;this._pingTimer=null;this._attempted=false;this._pingPending=false}
  _stop(){this._cancelLoad();this._dashboard?.dispose();this._dashboard=null;this._session=null;this._wasOffline=false;this._retryAt=0;this._attempts=0;this._failureSince=null;this._terminal=false;this._nextPing=0;this._notice=null;this._scene=null;this._bindings=null;this._messageKind=null;this.shadowRoot.replaceChildren()}
  _scope(){return [this._session?.user,this._config?.home]}
  _recoveryLog(event){
    if(!this._session)return;
    if(this._dashboard){this._dashboard.recovery(event);return;}
    const key=genieDisplayKey(this._scope())?.replace('genie.display.v1.','genie.diagnostics.v2.');
    try{if(key){const rows=JSON.parse(localStorage.getItem(key)||'[]');localStorage.setItem(key,JSON.stringify([...(Array.isArray(rows)?rows:[]).slice(-99),[Date.now(),event]]));}}catch{}
  }
  _markOffline(){
    if(!this._wasOffline){
      this._cancelLoad();this._wasOffline=true;this._failureSince??=Date.now();
      this._dashboard?.offline();this._recoveryLog('Recovery disconnected');
    }
  }
  _connect(){
    if(!this.isConnected||!this._config)return;
    const h=this._hass;if(this._synthetic){this._sync();return}
    const user=h?.user;
    // Never retain private art across user or connection changes.
    if(this._session&&(this._session.user!==user?.id||this._session.connection!==h?.connection))this._stop();
    if(!user?.id||typeof h.callWS!=='function'){this._message('loading');return;}
    if(!this._session)this._session={user:user.id,connection:h.connection};
    if(h.connected===false||h.connection?.connected===false){
      if(this._terminal){this._terminal=false;this._retryAt=0;}
      this._markOffline();if(!this._dashboard)this._message('offline');return;
    }
    if(this._terminal)return;
    if(this._dashboard&&!this._wasOffline){this._sync();return;}
    if(this._attempted||Date.now()<this._retryAt)return;
    this._attempted=true;const generation=this._generation,home=this._config.home;
    if(!this._dashboard)this._message('loading');
    if(this._failureSince!==null)this._recoveryLog('Recovery retry');
    const fail=error=>{
      if(generation!==this._generation||!this.isConnected||!this._attempted)return;
      this._cancelLoad();this._failureSince??=Date.now();
      // A denial or unavailable home is never healed by repeated reloads. Remove any old map.
      if(['unauthorized','home_unavailable'].includes(error?.code)){
        this._recoveryLog('Recovery access unavailable');this._dashboard?.dispose();this._dashboard=null;this._scene=null;this._bindings=null;this._terminal=true;
        this._message(error.code==='unauthorized'?'denied':'missing');return;
      }
      this._wasOffline=true;this._dashboard?.offline();this._attempts++;
      this._retryAt=Date.now()+Math.min(30000,2000*2**Math.min(this._attempts-1,4));
      this._recoveryLog(error?.code==='genie_timeout'?'Recovery load timeout':'Recovery load failed');
      if(!this._dashboard)this._message('offline');
    };
    this._loadTimer=setTimeout(()=>fail({code:'genie_timeout'}),12000);
    Promise.resolve().then(()=>generation===this._generation?h.callWS({type:'genie_floorplan/get_home',home_id:home}):null).then(payload=>{
      if(generation!==this._generation||!this.isConnected||!this._attempted)return;
      if(this._hass?.connected===false||this._hass?.connection?.connected===false){this._markOffline();return;}
      const recovering=this._failureSince!==null;
      this._mount(payload);
      this._wasOffline=false;
      this._sync(true);
      clearTimeout(this._loadTimer);this._loadTimer=null;this._attempted=false;this._wasOffline=false;this._failureSince=null;this._attempts=0;this._retryAt=0;this._nextPing=Date.now()+30000;
      this._notice?.remove();this._notice=null;
      if(recovering)this._recoveryLog('Recovery succeeded');
    }).catch(fail);
  }
  _wallMode(){
    if(this.shadowRoot.querySelector('main[data-gc-wall]'))return true;
    try{return genieDisplayPrefs(JSON.parse(localStorage.getItem(genieDisplayKey(this._scope())))).wall;}catch{return false;}
  }
  _watchdog(){
    if(!this.isConnected||!this._config||this._synthetic||document.hidden)return;
    const h=this._hass,now=Date.now();
    if(!this._dashboard||this._wasOffline||h?.connected===false||h?.connection?.connected===false||this._session?.user!==h?.user?.id||this._session?.connection!==h?.connection)this._connect();
    if(!this._session||this._terminal)return;
    // Use the host websocket's supported ping API, never a separate credential/socket.
    if(this._dashboard&&!this._wasOffline&&!this._pingPending&&now>=this._nextPing&&typeof h?.connection?.ping==='function'){
      this._pingPending=true;this._nextPing=now+30000;const generation=this._generation;
      const finish=ok=>{
        if(generation!==this._generation||!this._pingPending)return;
        clearTimeout(this._pingTimer);this._pingTimer=null;this._pingPending=false;
        if(!ok){this._markOffline();this._recoveryLog('Recovery heartbeat failed');this._connect();}
      };
      this._pingTimer=setTimeout(()=>finish(false),8000);
      Promise.resolve().then(()=>h.connection.ping()).then(()=>finish(true),()=>finish(false));
    }
    if(this._failureSince!==null&&now-this._failureSince>=30000&&this._wallMode()&&navigator.onLine!==false)this._offerReload();
  }
  // The card never reloads the page on its own: a full reload takes down every other card
  // on the dashboard. After a failed recovery it offers a reload and waits for a press.
  _offerReload(){
    const he=this._lang()==='he';
    const text=he?'אין תגובה מ־Home Assistant. טען מחדש את הדף כדי לנסות להתחבר שוב.':'Home Assistant is not responding. Reload the page to try again.';
    const label=he?'טעינת הדף':'Reload page';
    let bar=this._notice;
    if(!bar||bar.parentNode!==this.shadowRoot){
      // Inline styles survive the card replacing its own shadow content with a status message.
      this.style.position='relative';
      bar=document.createElement('div');bar.className='gc-recovery';bar.setAttribute('role','status');
      bar.style.cssText='display:flex;align-items:center;gap:12px;width:max-content;max-width:calc(100% - 20px);margin:10px auto;padding:8px 8px 8px 16px;border:1px solid #ffffff4a;border-radius:12px;background:#272a2c;color:#f5f4ef;font:14px/1.35 system-ui,sans-serif;box-shadow:0 10px 40px #0008';
      const span=document.createElement('span');
      const button=document.createElement('button');button.type='button';
      button.style.cssText='font:inherit;min-height:44px;padding:8px 16px;border:1px solid #ffffff4a;border-radius:9px;background:#3d4043;color:inherit;cursor:pointer';
      const paint=on=>{button.style.background=on?'#4c5054':'#3d4043'};
      button.addEventListener('mouseenter',()=>paint(true));button.addEventListener('mouseleave',()=>paint(false));
      button.addEventListener('focus',()=>paint(true));button.addEventListener('blur',()=>paint(false));
      button.addEventListener('click',()=>{this._recoveryLog('Recovery page reload');const view=this.ownerDocument?.defaultView;if(view)view.location.reload();});
      bar.append(span,button);
      this.shadowRoot.append(bar);
      this._notice=bar;
      this._recoveryLog('Recovery reload offered');
    }
    if(this._dashboard){
      // Sit below the card's own toolbar, whose height depends on the language and width.
      const top=this.shadowRoot.querySelector('.gc-top');
      bar.style.position='absolute';bar.style.top=Math.round((top?.getBoundingClientRect().height||48)+10)+'px';bar.style.insetInline='0';bar.style.zIndex='9';
    }
    else{bar.style.position='static';bar.style.top='';bar.style.insetInline='';bar.style.zIndex='';}
    bar.dir=he?'rtl':'ltr';
    bar.firstChild.textContent=text;bar.lastChild.textContent=label;
  }
  _mount(payload){
    const scene=parseScene(payload?.scene,payload?.assets), bindings=payload?.bindings;
    if(!isRecord(bindings))throw Error('Invalid Genie Floorplan bindings');
    this._dashboard?.dispose();this._dashboard=null;this._messageKind=null;
    this._scene=scene;this._bindings=bindings;
    this.shadowRoot.innerHTML=GENIE_COMPACT_STYLES+genieCardLayout;
    this._dashboard=mountCompactGenie(this.shadowRoot,{floors:scene.floors,language:this._lang(),homeName:this._config.homeName,displayScope:this._synthetic?['genie-fictional','demo']: [this._session?.user,this._config.home],adapter:{
      search:(p,key,q)=>this._searchSongs(p,key,q),playSong:(p,key,item)=>this._playSong(p,key,item),
      light:(r,a,v)=>this._act(r,a,v), cover:(id,a,v)=>this._actCover(id,a,v), device:(r,i)=>this._device(r,i), placement:(p,a)=>this._actPlacement(p,a), scene:(f,i)=>this._quick(f,i),
      home:this._synthetic||!this._hass?.panels?null:()=>this.ownerDocument.defaultView.location.assign(genieHomeURL(this._config.homePath,this.ownerDocument.defaultView.location.origin))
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
  _scenes(f){
    const list=this._id('scenes',f.id), seen=new Set();if(!Array.isArray(list))return [];
    return list.flatMap(entry=>{const id=quickID(entry);if(!quickDomain(id)||seen.has(id))return [];seen.add(id);return [{id,name:localHomeName(entry?.name),icon:GENIE_QUICK_ICONS.includes(entry?.icon)?entry.icon:entityDomain(id)}];}).slice(0,8);
  }
  _format(id,value){
    const name=value?.attributes?.friendly_name;
    let state;const he=this._lang()==='he', nativeLang=this._hass?.language?.toLowerCase().startsWith('he');
    try{state=live(value)&&he===Boolean(nativeLang)?this._hass.formatEntityState?.(value):null}catch{}
    if(live(value)&&he&&!['sensor'].includes(entityDomain(id))&&(!state||state===value.state)&&Object.hasOwn(HA_HE_STATES,value.state))state=HA_HE_STATES[value.state];
    if(!state&&live(value)){const unit=value?.attributes?.unit_of_measurement;state=value.state+(typeof unit==='string'&&unit?' '+unit:'')}
    const domain=entityDomain(id);
    return {name:typeof name==='string'&&name?name.slice(0,150):id, state:String(state??'').slice(0,120), available:live(value), domain, active:HA_MARKER_ACTIVE[domain]?.includes(value?.state)??false};
  }
  async _more(id){if(!live(this._entity(id))||!this._canAct())return;const generation=this._generation;await this._dashboard?.closeFullscreen();if(generation===this._generation&&this._canAct())this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
  _canAct(){return this._hass?.connected!==false&&this._hass?.connection?.connected!==false&&!this._wasOffline&&!this._terminal&&!!(this._synthetic||this._dashboard&&this._session?.user===this._hass?.user?.id)}
  _device(r,i){const id=this._devices(r)[i];if(!['sensor','binary_sensor'].includes(entityDomain(id)))this._more(id)}
  _quick(f,i){
    const id=this._scenes(f)[i]?.id,d=entityDomain(id);
    if(!quickDomain(id)||!quickReady(id,this._entity(id))||!this._canAct())return;
    if(d==='script'&&!this._synthetic)return this._hass.callWS({type:'genie_floorplan/run_script',home_id:this._config.home,floor_id:f.id,entity_id:id});
    return this._hass.callService(d,'turn_on',{entity_id:id});
  }
  _actPlacement(p,action){
    const id=this._id('placements',p.id), v=this._entity(id), d=entityDomain(id);if(!this._canAct())return;
    if(d==='scene'&&sceneReady(v))return this._hass.callService(d,'turn_on',{entity_id:id});
    if(!live(v))return;
    if(d==='media_player'&&action){
      const cmd={previous:'media_previous_track',next:'media_next_track',play:'media_play',pause:'media_pause'}[action];
      if(typeof cmd==='string')return this._hass.callService(d,cmd,{entity_id:id});
    }
    if(action==='advanced'){this._more(id);return;}
    if(['light','switch','fan'].includes(d)&&['on','off'].includes(v.state))return this._hass.callService(d,'toggle',{entity_id:id});
    this._more(id);
  }
  _songTarget(p,key){
    const id=this._id('placements',p.id);
    if(!this._canAct()||id!==key||entityDomain(id)!=='media_player'||!live(this._entity(id)))throw Error('Player unavailable');
    return id;
  }
  async _searchSongs(p,key,query){
    const entity_id=this._songTarget(p,key);
    const response=await this._hass.callWS({type:'media_player/search_media',entity_id,search_query:query,
      media_content_type:'track',media_content_id:'tracks'});
    return response.result.filter(t=>t?.can_play&&typeof t.title==='string'&&typeof t.media_content_id==='string'&&t.media_content_id&&
      typeof t.media_content_type==='string'&&(!t.media_class||['track','music'].includes(t.media_class))).slice(0,20);
  }
  _playSong(p,key,item){
    const entity_id=this._songTarget(p,key);
    return this._hass.callService('media_player','play_media',{entity_id,
      media_content_type:item.media_content_type,media_content_id:item.media_content_id});
  }
  _nowPlaying(v){
    const a=v?.attributes||{},text=x=>typeof x==='string'?x.slice(0,180):'';
    const url=a.entity_picture;
    const art=typeof url==='string'&&/^\/api\/(media_player_proxy|image_proxy|image|media_source_proxy)\//.test(url)?url:'';
    return {status:v?.state,title:text(a.media_title),artist:text(a.media_artist),art,
      searchable:Boolean(Number(a.supported_features)&4194304), // MediaPlayerEntityFeature.SEARCH_MEDIA
      flags:Number(a.supported_features)||0,duration:Number(a.media_duration)||0,
      position:Number.isFinite(a.media_position)?Math.max(0,a.media_position):null,
      updated:Date.parse(a.media_position_updated_at)||0};
  }
  _sync(force=false){
    if(!this._dashboard)return;
    if(this._wasOffline){this._dashboard.offline();return;}
    const rooms=Object.create(null),unplaced=Object.create(null),shutters=Object.create(null),placements=Object.create(null),scenes=Object.create(null);
    const positioned=new Set(this._scene.floors.flatMap(f=>f.shutters.map(s=>this._shutterID(s)).filter(Boolean)));
    for(const f of this._scene.floors){
      const coverIDs=new Set([this._coverID(f)]);
      for(const r of f.rooms){
        const id=this._light(r), v=this._entity(id), a=v?.attributes||{}, modes=Array.isArray(a.supported_color_modes)?a.supported_color_modes:[];
        const color=Array.isArray(a.rgb_color)&&a.rgb_color.length===3&&a.rgb_color.every(Number.isFinite)?GENIE_SHADES.map(x=>x[1].slice(1).match(/../g).map(v=>parseInt(v,16))).map(c=>c.reduce((sum,x,i)=>sum+(x-a.rgb_color[i])**2,0)).reduce((min,n,i,all)=>n<all[min]?i:min,0):0;
        const light=entityDomain(id)==='light', devices=this._devices(r);
        const actualRgb=Array.isArray(a.rgb_color)&&a.rgb_color.length===3&&a.rgb_color.every(Number.isFinite)?a.rgb_color.map(x=>Math.max(0,Math.min(255,Math.round(x)))):null;
        devices.filter(d=>entityDomain(d)==='cover').forEach(d=>coverIDs.add(d));
        rooms[r.id]={kind:r.kind==='fan'?'fan':'light',key:id,configured:Boolean(id),on:v?.state==='on',available:['on','off'].includes(v?.state),level:percent(a.brightness/255*100)??76,color,actualRgb,rgb:light&&modes.some(x=>HA_RGB.includes(x)),dimmer:light&&modes.some(x=>HA_DIM.includes(x)),devices:devices.map(id=>this._format(id,this._entity(id)))};
      }
      unplaced[f.id]=[...coverIDs].filter(id=>id&&!positioned.has(id)).map(id=>this._coverState(id));
      for(const s of f.shutters){const id=this._shutterID(s);if(id)shutters[s.id]=this._coverState(id);}
      for(const p of f.placements){const id=this._id('placements',p.id), d=entityDomain(id);if(!GENIE_PLACE_DOMAINS.includes(d))continue;const v=this._entity(id);placements[p.id]={...this._format(id,v),...(f.nowPlaying&&d==='media_player'?{music:this._nowPlaying(v)}:{}),key:id,kind:genieKind(p.kind,d),advanced:d==='light'&&v?.attributes?.supported_color_modes?.some?.(m=>HA_DIM.includes(m)||HA_RGB.includes(m))===true,available:d==='scene'?sceneReady(v):live(v),on:v?.state==='on'};}
      scenes[f.id]=this._scenes(f).map(({id,name,icon})=>{const v=this._entity(id), formatted=this._format(id,v);return {...formatted,key:id,name:name||formatted.name,icon,available:quickReady(id,v)}});
    }
    this._dashboard.update({rooms,unplaced,shutters,placements,scenes,online:Boolean(this._hass&&this._hass.connected!==false),force});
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
