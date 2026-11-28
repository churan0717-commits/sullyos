const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/build/BeautyPosterDialog-rq9MtIUT.js","assets/build/vendor-react-DyEWdkUB.js","assets/build/main-NVWLR11k.js","assets/build/useLocalBackHandler-Dj9gybmZ.js","assets/build/vendor-capacitor-DtNwoD35.js","assets/build/vendor-blob-store-t5gmMSH4.js","assets/build/friendFeed-BISO-ce_.js","assets/build/vendor-lUNr8COU.js","assets/build/userLocation-DxE2nslE.js","assets/build/cssImageAssets-Dlu6auRO.js","assets/build/spaceAssets-CUs3_vta.js","assets/build/main-CoJJ8f_l.css","assets/build/WhiteboxSoundEditor-B6Gsj3Ie.js","assets/build/shareCardCanvas-CQNnvEEN.js","assets/build/BeautyCatalog-A4ILjCjG.js","assets/build/decorationLibrary-DsUmj1LZ.js","assets/build/exportGuard-B8a0gE6F.js","assets/build/BubbleMaker-ma2mI1dn.js","assets/build/bubbleAppearance-DX8a3DJ-.js"])))=>i.map(i=>d[i]);
import{_ as re}from"./vendor-capacitor-DtNwoD35.js";import{cl as n,ck as Qa,av as t}from"./vendor-react-DyEWdkUB.js";import{C as ve}from"./spaceAssets-CUs3_vta.js";import{eT as qa,e$ as Ia,d_ as ko,eO as pe,c$ as fr,D as At,cw as br,eY as Hr,dA as we,bv as ke,h as Ir,e as Ka,e_ as mr,dP as xr,dt as jo,p as Gr,E as qr,Q as Eo,d2 as So}from"./useLocalBackHandler-Dj9gybmZ.js";import{portableCssImages as $r,localizeCssImages as Ao}from"./cssImageAssets-Dlu6auRO.js";import{o5 as Ke,ol as Mo,nZ as ue,mj as No,kY as zo,bb as te,mP as ae,re as ie,pX as Ua,qo as he,qY as jt,ai as fe,nM as be,f$ as Bo,gA as ee,j0 as ce,f_ as _o,bV as Vt,mX as Re,rd as Ba,p8 as Le,qX as Po,m9 as Je,dT as ta,lp as Ja,mT as Vr,mU as Do,G as _a,oS as je,gu as Oe,po as gr,H as Wr,k as Ee,mQ as me,p as Xe,rf as Te,b4 as Ur,cj as Qr,rg as Ro,mE as Fe,eW as Lo,ak as Oo,l7 as To,qO as Fo,qJ as Ho,kJ as yr,ms as ne,g0 as Na,C as Io,z as Go,I as qo,j9 as Se,mS as $o,j2 as Vo,ax as Wo,at as Uo,pA as Qo,jY as Zo,mq as Yo,h0 as Ko,mZ as Jo,pn as Xo,oM as tn,nA as an,rb as Cr,pI as Ae,f6 as en,f5 as rn}from"./main-NVWLR11k.js";import{b as on}from"./vendor-blob-store-t5gmMSH4.js";import{d as Zr,c as Me,a as ba,w as nn,W as sn,i as ln,s as cn}from"./WhiteboxSoundEditor-B6Gsj3Ie.js";import{remixOrigin as Pa,originLabel as Yr,canEditDecoration as fa,readDecorationOrigin as $t,combineDecorationOrigins as Kr,deleteLibraryDecoration as Jr,saveLibraryDecoration as Ga,readLibraryDecorations as Ne,saveLibraryDecorationBatch as dn,writeDecorationOrigin as Ha,replaceReceivedDecoration as pn,importedOrigin as un}from"./decorationLibrary-DsUmj1LZ.js";import{c as vr}from"./exportGuard-B8a0gE6F.js";const He=n.createContext(null);function hn(){const e=n.useContext(He),r=n.useRef(null);return n.useLayoutEffect(()=>{const o=r.current;return e!=null&&e.active||o==null||o.showModal(),()=>o==null?void 0:o.close()},[e==null?void 0:e.active]),{trial:e,dialog:r}}function g2({onReturn:e,onUse:r,onScroll:o}){const[s,i]=n.useState(null),[c,w]=n.useState(!1),[E,b]=n.useState(""),C=n.useRef(!1),M=n.useRef(null),B=n.useRef(0),A=()=>{C.current||e()};qa(()=>(A(),!0),100),n.useLayoutEffect(()=>{const d=document.createElement("div");return d.style.setProperty("all","initial","important"),document.documentElement.append(d),i(d.attachShadow({mode:"open"})),()=>d.remove()},[]),n.useLayoutEffect(()=>{const d=M.current;return d==null||d.showModal(),()=>d==null?void 0:d.close()},[s]);const f=async()=>{if(!C.current){C.current=!0,w(!0),b("");try{await r()}catch(d){b(d instanceof Error?d.message:"应用失败，请重试")}finally{C.current=!1,w(!1)}}};return s&&Qa.createPortal(t.jsxs(t.Fragment,{children:[t.jsx("style",{children:`
      dialog { position:fixed; inset:0; margin:auto; width:max-content; max-width:min(85vw,320px); height:fit-content;
        box-sizing:border-box; padding:12px 16px; border:1px solid #ddd; border-radius:16px; background:#fff;
        color:#222; font:14px/1.4 system-ui,sans-serif; color-scheme:light; text-align:center; box-shadow:0 4px 24px #0003; }
      dialog::backdrop { background:transparent; touch-action:none; }
      strong { display:block; margin-bottom:8px; }
      button { font:inherit; padding:6px 14px; min-height:36px; border:0; border-radius:10px; background:#eee; color:#222; }
      button + button { margin-left:8px; background:#272727; color:white; }
      p { margin:6px 0; overflow-wrap:anywhere; color:#942d28; }
    `}),t.jsxs("dialog",{ref:M,"aria-label":"聊天装扮试用",onCancel:d=>{d.preventDefault(),A()},onWheel:d=>o(d.deltaY),onTouchStart:d=>{B.current=d.touches[0].clientY},onTouchMove:d=>{const m=d.touches[0].clientY;o(B.current-m),B.current=m},children:[t.jsx("strong",{role:"status",children:"试用中…"}),E&&t.jsx("p",{role:"alert",children:E}),t.jsx("button",{type:"button",disabled:c,onClick:A,children:"返回"}),t.jsx("button",{type:"button",disabled:c,onClick:()=>void f(),children:c?"应用中…":"使用"})]})]}),s)}const Za=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Jt=e=>Ua(e).replace(/\/\*[\s\S]*?\*\//g,"").trim(),wr=e=>!(e!=null&&e.src)||e.src==="none"?{src:"none"}:{src:e.src,volume:e.volume??.6},kr=e=>e&&{user:{borderRadius:20,opacity:1,...e.user},ai:{borderRadius:20,opacity:1,...e.ai},customCss:Jt(e.customCss||"")},Ya=(e,r)=>({...e,preset:(e==null?void 0:e.preset)||r,name:void 0,customCss:Jt((e==null?void 0:e.customCss)||"")}),jr=e=>({styleId:e.styleId,customCss:Jt(e.customCss||""),...e.styleId==="custom"?{customColors:{bg:"#1f2937",accent:"#fbbf24",text:"#f1f5f9",...e.customColors}}:{}});function fn(e,r,o,s,i,c){const w=new Map,E=d=>(w.has(d)||w.set(d,(async()=>{if(d.startsWith("blobref:"))return ko(d);if(d.startsWith("blob:")||/^\/(?!\/)[^\s"\'<> {}]+$/.test(d)){const m=await fetch(d);if(!m.ok)throw Error("Local asset unavailable");return on(await m.blob())}return d.includes("url(")&&d.includes("blobref:")?$r(d):d})()),w.get(d)),b=async d=>{if(typeof d=="string")return E(d);if(Array.isArray(d))return Promise.all(d.map(b));if(Za(d)){const m={};for(const h of Object.keys(d).sort())d[h]!==void 0&&(m[h]=await b(d[h]));return m}return d},C=async(d,m)=>d===m||JSON.stringify(await b(d))===JSON.stringify(await b(m)),M=Ke(e,r),B={layout:{...te,...No({...M,...r?zo(M,r.chatFineTune):{}})},bubbles:kr(o),background:{image:((r==null?void 0:r.chatBackground)??e.chatBackground)||null,style:M.chatBackgroundStyle||"plain"},sound:wr(ue(r==null?void 0:r.chromeCustomCss,r==null?void 0:r.chatSound,M.chatChromeCustomCss,e.chatSound)),css:[M.chatChromeCustomCss,r==null?void 0:r.chromeCustomCss].filter(Boolean).join(`
`),profile:(r==null?void 0:r.chatProfileAppearance)||e.chatProfileAppearance||{customCss:""},psyche:jr(Mo(e,r)),date:Ya(r==null?void 0:r.dateAppearance,"none"),story:Ya(e.storyAppearance,"none"),...c?{collaboration:Ia(c)}:{},schedule:Ya(e.scheduleCardAppearance,"original"),journal:Ya(e.journalAppearance,"original")},A=new WeakMap,f=async d=>{var h,v,x,U;if(!Za(d))return"";const m=[];if(d.format==="sullyos-chat-decoration"&&Za(d.parts))for(const[q,$]of Object.entries(d.parts)){if(!(q in B))continue;let k=$,G=B[q];if(q==="collaboration"&&(k=Ia($),k={...k,customCss:Jt(k.customCss)},G={...G,customCss:Jt(G.customCss)}),q==="layout"&&(k={...te,...$}),q==="bubbles"&&(k=kr($)),q==="sound"&&(k=wr($)),q==="psyche"&&(k=jr($)),["date","story","schedule","journal"].includes(q)&&(k=Ya($,q==="date"||q==="story"?"none":"original")),q==="bubbles"){const z=await C(k,G);if(!!!((h=k==null?void 0:k.user)!=null&&h.avatarDecoration||(v=k==null?void 0:k.ai)!=null&&v.avatarDecoration)){m.push(z);continue}let Q=z;if(!Q){for(const Z of["user","ai"])if((x=k==null?void 0:k[Z])!=null&&x.avatarDecoration&&((U=G==null?void 0:G[Z])!=null&&U.avatarDecoration)&&await C(k[Z].avatarDecoration,G[Z].avatarDecoration)){Q=!0;break}}m.push(z,Q);continue}if(q==="css"){const z=String($||""),O=[...z.matchAll(/\/\* sully-composer:(avatar|background) \*\/\n?([\s\S]*?)\/\* end-sully-composer:\1 \*\//g)],Q=tt=>tt.replace(ie("avatar"),"").replace(ie("background"),""),Z=!!(d.parts.layout||Object.keys(d.parts).filter(tt=>tt!=="css").length>1);if(O.length){const tt=Jt(Q(z)),H=Jt(Q(String(G)));(tt||Z)&&m.push(await C(tt,H));const J=ae(String(G)),Y=ae(z);if(O.some(S=>S[1]==="avatar")){const S=(I,g)=>C(he(Jt(I),"both").trim(),he(Jt(g),"both").trim());if(Z||Y.user&&Y.ai){const I=Y.shared??Y.user??"",g=Y.shared??Y.ai??"",X=J.shared??J.user??"",dt=J.shared??J.ai??"";m.push(I?!!X&&await S(I,X):!X),m.push(g?!!dt&&await S(g,dt):!dt)}else{const I=Y.shared||Y.user||Y.ai||"",g=[J.shared,J.user,J.ai].filter(dt=>!!dt);let X=!1;for(const dt of g)if(await S(I,dt)){X=!0;break}m.push(X)}}for(const S of O)if(S[1]==="background"){const I=[...String(G).matchAll(ie("background"))].map(g=>g[1]).join(`
`);m.push(await C(Jt(S[2]),Jt(I)))}continue}k=Jt(z),G=Jt(G)}m.push(await C(k,G))}else if(Za(d.theme)){const q={...d.theme},$={};delete q.launcherWidgetImage;for(const k of Object.keys(q))$[k]=e[k];m.push(await C(q,$)),d.customIcons&&m.push(await C(d.customIcons,s))}return m.length&&m.every(Boolean)?"使用中":m.some(Boolean)?"部分使用中":""};return d=>Za(d)?(A.has(d)||A.set(d,f(d).catch(()=>"")),A.get(d)):Promise.resolve("")}const Er={library:"打开装扮收藏",maker:"打开装扮制作器",import:"导入装扮完成",apply:"应用装扮完成",save:"保存装扮完成",share:"分享装扮",submit:"提交美化审核",update:"更新本机装扮完成"},Sr={chat:"聊天装扮",appearance:"桌面主题",whitebox:"白框",bubbles:"气泡",avatar:"头像框",background:"聊天背景",psyche:"心象",sound:"提示音",collaboration:"协同工作",schedule:"日程表",journal:"交换日记",outfit:"搭配",file:"文件",image:"图片",css:"CSS",code:"分享码",new:"首次投稿",revision:"更新投稿"};function zt(e,r){!Object.prototype.hasOwnProperty.call(Er,e)||typeof r!="string"||!Object.prototype.hasOwnProperty.call(Sr,r)||pe(Er[e],{分类:Sr[r]})}function Ie(e){e==="open"&&pe("打开美化作者收件箱"),(e==="success"||e==="failure")&&pe("拉取美化作者收件箱",{结果:e==="success"?"成功":"失败"})}const bn="sullyos-chat-decoration",mn=1,xn="星轨 · 深空",gn={layout:{chatAvatarMode:"grouped",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatBubbleStyle:"modern",chatMessageSpacing:"spacious",chatShowTimestamp:"always",chatHeaderStyle:"default",chatInputStyle:"rounded",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatSendButtonStyle:"circle",chatModuleAlign:"center",chatHideHeaderBuffs:!1},bubbles:{id:"acid-orbit",name:"酸性星轨",type:"custom",user:{textColor:"#25223f",backgroundColor:"#d4c8f6",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#292b41",voiceBarActiveBg:"#47405f",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#e2d6ff",voiceBarTextColor:"#f4efff"},ai:{textColor:"#f1edff",backgroundColor:"#292b40",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#292b41",voiceBarActiveBg:"#47405f",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#e2d6ff",voiceBarTextColor:"#f4efff"}},background:{image:null,style:"plain"},psyche:{styleId:"stellar"},css:`/* ACID ORBIT / 酸性星轨 — SullyOS 完整聊天装扮
   银白细框 · 液态冷紫 · 深空。所有素材均为本地 CSS，无外链。
   导入 JSON 获得配套气泡与布局；CSS 也可独立粘贴至白框编辑器。 */
.sully-chat-root {
  --acid-ink: #10121f;
  --acid-text: #f0edff;
  --acid-muted: #bcb6d9;
  --acid-line: rgba(231,224,255,.43);
  --acid-violet: #c2b0ff;
  color: #f0edff !important;
  background-color: #10121f !important;
  background-image:
    radial-gradient(ellipse at 0% 82%, #8578d752, transparent 43%),
    radial-gradient(ellipse at 105% 12%, #787fd64a, transparent 39%),
    radial-gradient(circle at 32% 18%, #f4edff99 0 .7px, transparent 1px),
    radial-gradient(circle at 78% 61%, #c7bdff99 0 .6px, transparent 1px),
    radial-gradient(circle at 48% 79%, #f7edff66 0 .5px, transparent 1px),
    linear-gradient(155deg, #11131f, #171829 62%, #23253c) !important;
  background-size: auto, auto, 113px 157px, 163px 211px, 79px 131px, auto !important;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.sully-chat-header {
  padding-bottom: 27px !important;
  background: linear-gradient(115deg, #171927ed, #292b43e8) !important;
  color: #f0edff !important;
  border-bottom: 1px solid #e6deff4f !important;
  box-shadow: 0 8px 28px #00000026, inset 0 -1px #ffffff0a !important;
  overflow: visible !important;
}
.sully-chat-header::after {
  content: "ACID ORBIT  /  PRIVATE FREQUENCY";
  position: absolute; left: 18px; bottom: 7px; color: #c9c1e6;
  font: 8px/1.5 ui-monospace, monospace; letter-spacing: .22em;
  pointer-events: none;
}
.sully-chat-name { color: #f5f1ff !important; letter-spacing: .06em; }
.sully-chat-status, .sully-chat-token { color: #c3badf !important; }
.sully-chat-token { background: #d3c2ff16 !important; border: 1px solid #d3c2ff33 !important; }
.sully-chat-back, .sully-chat-trigger {
  color: #f3edff !important; background: #dbceff12 !important;
  border: 1px solid #d8cbff40 !important; border-radius: 50% !important;
}
.sully-chat-avatar, .sully-chat-message-avatar-img {
  border: 1px solid #efe9ffc9 !important;
  box-shadow: 0 0 0 3px #c6b3ff12, 0 0 15px #bba2ff2b !important;
}
.sully-chat-avatar-wrap { overflow: visible !important; }
.sully-chat-avatar-wrap::after {
  content: "✧"; position: absolute; right: -5px; bottom: -8px;
  color: #f3edff; font-size: 23px; line-height: 1;
  text-shadow: 0 0 9px #bba2ff; pointer-events: none;
}
.sully-chat-buffs button {
  color: #ded4ff !important; background: #b69ae915 !important;
  border: 1px solid #cbbcf536 !important; box-shadow: none !important;
}
.sully-chat-message { color: #c4bddb; }
.sully-chat-message-content { min-width: 0; }
.sully-chat-message-sender { color: #c9c1e4 !important; letter-spacing: .05em; }
.sully-bubble-ai, .sully-bubble-user {
  position: relative; border: 1px solid #e4dbff6b !important;
  padding: 12px 16px !important; font-size: 14px; line-height: 1.8;
  overflow-wrap: anywhere; word-break: normal;
  box-shadow: inset 0 1px 0 #ffffff2e, inset 0 -5px 15px #a79add10, 0 5px 20px #00000020 !important;
}
.sully-bubble-ai {
  color: #f1edff !important;
  background: linear-gradient(135deg, #383b53e8, #202332eb 70%, #3e3b58df) !important;
  border-radius: 5px 21px 21px 21px !important;
}
.sully-bubble-user {
  color: #25223f !important;
  background: linear-gradient(120deg, #eee7ff, #bfb3e9 68%, #d8cefa) !important;
  border-color: #f9f5ffd9 !important;
  border-radius: 21px 5px 21px 21px !important;
  box-shadow: inset 0 1px 4px #ffffffa8, 0 0 19px #b69aff26 !important;
}
.sully-bubble-ai::before, .sully-bubble-user::before { content: none !important; }
.sully-bubble-group-last::after {
  content: "✦"; position: absolute; bottom: -8px; right: 9px;
  color: #fff5ff; font: 16px/1 serif; text-shadow: 0 0 8px #a98bff;
  pointer-events: none;
}
.sully-emoji-msg { object-fit: contain; }
.sully-chat-system, .sully-chat-interaction {
  color: #cfc5ea !important; background: #171828b8 !important;
  border: 1px solid #d6c8ff2b !important; border-radius: 12px !important;
}
/* 语音：播放、等待、字幕共用同一套银紫材质。 */
.sully-voice-bar {
  color: #f4efff !important;
  background: linear-gradient(110deg, #34344f, #202236) !important;
  border: 1px solid #ddd2ff8a !important; border-radius: 22px !important;
  box-shadow: inset 0 0 14px #d5c7ff19, 0 0 12px #b9a1ff13 !important;
  min-height: 43px;
}
.sully-voice-bar-button {
  color: #fff !important; background: linear-gradient(140deg, #b4a0f3, #7764bc) !important;
  border: 1px solid #eadfff99; box-shadow: 0 0 11px #b69cf54d !important;
}
.sully-voice-bar-wave-segment { background: #e2d6ff !important; }
.sully-voice-bar-toggle { color: #eee4ff !important; background: #eee4ff1f !important; }
.sully-voice-bar-transcript {
  color: #e4daff !important; background: #1b1c31 !important;
  border: 1px solid #c9b6ff40; border-radius: 12px !important; overflow-wrap: anywhere;
}
/* 转账：状态保留原文字，另以边线区分。 */
.sully-chat-transfer-card, .sully-chat-transfer-receipt {
  color: #f3edff !important;
  background: radial-gradient(ellipse at 105% 105%, #c4aaff65, transparent 60%), linear-gradient(135deg, #57517b, #30364f 55%, #51486d) !important;
  border: 1px solid #e2d5ffb8 !important; border-radius: 22px 6px 22px 6px !important;
  box-shadow: inset 0 0 18px #dfceff21, 0 0 18px #bca3ff24 !important;
  max-width: 100%; overflow-wrap: anywhere;
}
.sully-chat-transfer-card { padding: 18px !important; }
.sully-chat-transfer-header { padding-bottom: 10px; border-bottom: 1px solid #ecdeff30; }
.sully-chat-transfer-brand { color: #f1eaff !important; letter-spacing: .1em; font-size: 11px !important; }
.sully-chat-transfer-icon {
  color: #faf5ff !important; background: #d6c6ff24 !important;
  border: 1px solid #e5d4ff7a; box-shadow: 0 0 15px #baa0ff35;
}
.sully-chat-transfer-watermark { color: #e5d8ff !important; opacity: .14 !important; transform: rotate(-16deg); }
.sully-chat-transfer-amount { color: #fbf6ff !important; font-variant-numeric: tabular-nums; letter-spacing: .02em !important; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font-size: 29px !important; font-weight: 500 !important; margin: 13px 0 9px !important; }
.sully-chat-transfer-note {
  color: #e1d5f5 !important; white-space: normal !important;
  overflow: visible !important; overflow-wrap: anywhere; font-size: 12px !important;
}
.sully-chat-transfer-recipient { color: #dbd0ef !important; }
.sully-chat-transfer-status { color: #fff2ff !important; background: #e2d4ff20 !important; border-radius: 5px !important; }
.sully-chat-transfer-card[data-status="accepted"], .sully-chat-transfer-receipt[data-status="accepted"] { border-color: #bce5df !important; }
.sully-chat-transfer-card[data-status="returned"], .sully-chat-transfer-receipt[data-status="returned"] { border-color: #b5b3c6 !important; background: linear-gradient(135deg, #454458, #292c3e) !important; }
.sully-chat-transfer-overlay { background: #0a0b19bf !important; }
.sully-chat-transfer-dialog { background: #232438 !important; color: #f0eaff !important; border: 1px solid #d3c4ff91; }
.sully-chat-transfer-dialog div, .sully-chat-transfer-dialog span { background: transparent !important; color: inherit !important; }
.sully-chat-transfer-dialog button { background: #3c3b55 !important; color: #f3edff !important; border: 1px solid #d6c7ff70; min-height: 44px; }
.sully-chat-transfer-dialog .sully-chat-transfer-accept { background: linear-gradient(120deg, #d9c7ff, #ac9bdd) !important; color: #231e39 !important; }
/* 心象：保留原有折叠/展开，不覆盖其交互结构。 */
.sully-psyche-card {
  background: linear-gradient(125deg, #24253cf5, #171c2bf5) !important;
  color: #e9e1ff !important; border: 1px solid #d2c4ff6b !important;
  border-radius: 4px 20px 4px 20px !important;
  box-shadow: inset 3px 0 #c6afff80, 0 0 20px #a89ade14 !important;
}
.sully-psyche-title, .sully-psyche-subtitle { color: #d5c3ff !important; letter-spacing: .16em !important; }
.sully-psyche-preview, .sully-psyche-body { color: #ddd4f1 !important; line-height: 1.9 !important; overflow-wrap: anywhere; }
/* 用户要求全套 card：所有已开放种类统一外壳。HTML 沙盒内容保持自身样式。 */
.sully-chat-card[data-card-kind] {
  --sully-card-background: linear-gradient(135deg, #32344beF, #1d2235f5);
  --sully-card-color: #ece5ff;
  --sully-card-border: 1px solid #ddd0ff80;
  --sully-card-radius: 18px 5px 18px 5px;
  --sully-card-shadow: inset 0 1px 0 #fff2, 0 6px 22px #0002;
}
.sully-chat-card[data-card-kind] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {
  background-color: transparent !important; background-image: none !important;
  color: #e6dff6 !important; border-color: #d1c0f43b !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {
  background-color: #ffffff !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {
  background-color: #c9b1bd !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) { color: #fff4ff !important; }
.sully-chat-card[data-card-kind] .sully-chat-card-content button {
  border-radius: 9px !important;
}
.sully-chat-card[data-card-kind="transfer"] { --sully-card-background: transparent; --sully-card-border: 0; --sully-card-shadow: none; }
.sully-chat-card[data-card-kind="transfer"] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind="music_card"] { --sully-card-background: linear-gradient(125deg, #514567, #23263f 70%); }
.sully-chat-card[data-card-kind="score_card"] { --sully-card-background: linear-gradient(120deg, #34344a, #49405d); }
.sully-chat-card[data-card-kind="world_card"], .sully-chat-card[data-card-kind="vr_card"] { --sully-card-background: radial-gradient(ellipse at top right, #71729270, transparent), #202737; }
.sully-collaboration-file { color: #f2ebff !important; background: transparent !important; border-color: #d2c3ff70 !important; border-radius: 16px !important; }
.sully-collaboration-file-icon { color: #d9c6ff !important; }
.sully-collaboration-file-name { color: #f6efff !important; overflow-wrap: anywhere; }
.sully-collaboration-file-detail, .sully-collaboration-file-meta { color: #bdb3d6 !important; }
.sully-collaboration-file-action { color: #f3eaff !important; border: 1px solid #c9b2ff66; border-radius: 9px; }
.sully-schedule-change { color: #e7dcff !important; background: #2c2b42 !important; border: 1px solid #d5c2ff6b !important; }
/* 输入区保留应用的 safe-bottom，不固定高度、不盖住功能面板。 */
.sully-chat-inputbar { color: #e9e2ff !important; background: linear-gradient(0deg, #25273bf5, #171b2df5) !important; border-top: 1px solid #ded2ff45 !important; }
.sully-chat-composer { gap: 8px !important; }
.sully-chat-input-wrap {
  background: #d5c6ff0e !important; border: 1px solid #e2d5ff75 !important;
  border-radius: 25px !important; box-shadow: inset 0 0 14px #bbafff12 !important;
}
.sully-chat-textarea { color: #f0e9ff !important; background: transparent !important; font-size: 16px !important; caret-color: #dccbff; }
.sully-chat-textarea::placeholder { color: #afa6c9 !important; }
.sully-chat-actions-button { color: #ede4ff !important; background: #b6a2eb14 !important; border: 1px solid #d3c2ff73 !important; border-radius: 50% !important; }
.sully-chat-send-button {
  color: #fffaff !important; background: linear-gradient(135deg, #c0b0f0, #7866b8) !important;
  border: 1px solid #e1d6ffbf !important; box-shadow: inset 0 0 9px #fff4, 0 0 17px #aa8eff52 !important;
}
.sully-chat-panel, .sully-chat-emoji-suggestions, .sully-chat-auto-reply { background: #242638 !important; color: #e7def7 !important; border-color: #c1addc4d !important; }
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) { color: #e7def7 !important; background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel button div:not(.sully-chat-badge-dot), .sully-chat-panel button span:not(.sully-chat-swatch-dot):not(.sully-chat-badge-dot) { color: inherit !important; background-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-search { color: #e7def7 !important; background: #191b2b !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel .sully-chat-bubble-search::placeholder { color: #9c92b8 !important; }
.sully-chat-panel .sully-chat-bubble-pill { background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; color: #e7def7 !important; }
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) { color: inherit !important; background: transparent !important; border-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"], .sully-chat-panel .sully-chat-bubble-chip[data-active="true"] { background: #6d5aa8 !important; border-color: #cbb8ff !important; color: #ffffff !important; }
.sully-chat-panel .sully-chat-bubble-danger { background: #dc2626 !important; color: #ffffff !important; border-color: #f87171 !important; }
.sully-chat-panel .sully-chat-page-dot { background: #d3c3ff40 !important; border: 0 !important; padding: 0 !important; }
.sully-chat-panel .sully-chat-page-dot[data-active="true"] { background: #dccbff !important; }
.sully-chat-root :is(button,a,textarea):focus-visible { outline: 2px solid #e4d1ff !important; outline-offset: 3px; }
.sully-chat-send-button, .sully-chat-actions-button, .sully-chat-transfer-card { transition: transform .18s ease, box-shadow .18s ease !important; }
@media (hover:hover) {
  .sully-chat-send-button:hover, .sully-chat-actions-button:hover { transform: translateY(-2px); }
  .sully-chat-transfer-card:hover { transform: translateY(-2px); box-shadow: inset 0 0 18px #dfceff21, 0 0 24px #bca3ff45 !important; }
}
@media (prefers-reduced-motion:reduce) {
  .sully-chat-root :is(button,a), .sully-chat-transfer-card, .sully-voice-bar-wave-segment { animation: none !important; transition: none !important; }
}

/* SECOND CONTACT — 非对称轨道通讯舱。 */
.sully-chat-root {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='430' height='860' viewBox='0 0 430 860'%3E%3Cg fill='none' stroke='%23c9b7fc' stroke-opacity='.22'%3E%3Cellipse cx='378' cy='358' rx='103' ry='346' transform='rotate(32 378 358)'/%3E%3Cellipse cx='378' cy='358' rx='113' ry='358' transform='rotate(32 378 358)'/%3E%3Cpath d='M16 0V860M414 0V860M0 718H430' stroke-dasharray='2 9'/%3E%3C/g%3E%3Cg fill='%23e7d6ff' fill-opacity='.5'%3E%3Cpath d='M337 87l3 16 15 3-15 3-3 16-3-16-15-3 15-3zM47 641l2 11 11 2-11 2-2 11-2-11-11-2 11-2z'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(ellipse at 104% 52%, #b6a1f340, transparent 48%),
    radial-gradient(ellipse at -5% 89%, #76679a4d, transparent 42%),
    linear-gradient(148deg, #0d0e17, #202031 75%, #171822) !important;
  background-size: 100% auto, auto, auto, auto !important;
}
.sully-chat-header {
  position: relative !important; isolation: isolate;
  padding-top: calc(var(--safe-top, 0px) + 86px) !important;
  padding-bottom: 24px !important;
  background: linear-gradient(165deg, #c7b8e51a, #0d0e19d9 72%) !important;
  border-bottom: 1px solid #ddd3ec9c !important;
  border-radius: 0 0 34px 0 !important;
}
.sully-chat-header::before {
  content: "Acid Orbit"; position: absolute; left: 19px;
  top: calc(var(--safe-top, 0px) + 8px); right: 12px; height: 69px;
  color: #e5ddf1; font: italic 55px/.98 Georgia, "Times New Roman", serif;
  letter-spacing: -4px; padding: 3px 0 10px;
  border-bottom: 1px solid #d5c4ee42;
  text-shadow: 1px 1px #17131f, -1px -1px #fff8, 0 0 28px #b497ff40;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='116' height='72' viewBox='0 0 116 72'%3E%3Cg fill='none' stroke='%23dfd5f6'%3E%3Cellipse cx='61' cy='36' rx='52' ry='15' transform='rotate(-32 61 36)'/%3E%3Cellipse cx='61' cy='36' rx='25' ry='30' transform='rotate(28 61 36)'/%3E%3C/g%3E%3Cpath fill='%23f7edff' d='M61 9l4 22 20 5-20 4-4 24-4-24-20-4 20-5z'/%3E%3C/svg%3E") right center/100px 64px no-repeat;
  pointer-events: none;
}
.sully-chat-header::after { content: "◈  PRIVATE LINK     /     ACID ORBIT"; left: 20px; font-size: 7px; letter-spacing: .26em; }
.sully-chat-name { font-size: 18px !important; letter-spacing: .15em; }
.sully-chat-back, .sully-chat-trigger { border-radius: 3px 12px 3px 12px !important; }
.sully-chat-buffs button { border-radius: 2px !important; }
/* 与气泡实际顶边严格对齐，覆盖布局微调中的 top:-.5rem。 */
.sully-chat-root .sully-chat-message-ai > .sully-chat-message-avatar-slot,
.sully-chat-root .sully-chat-message-user > .sully-chat-message-avatar-slot {
  top: 0 !important; bottom: auto !important; transform: none !important;
}
.sully-chat-avatar-wrap::before {
  content: ""; position: absolute; inset: -4px;
  border: 1px solid #cbb9e67d; border-radius: 4px 13px 4px 13px;
  transform: rotate(-9deg); pointer-events: none;
}
.sully-chat-avatar-wrap::after { content: "+"; bottom: -5px; right: -6px; font: 16px/1 monospace; }
.sully-chat-message-avatar-img { border-radius: 3px 10px 3px 10px !important; }
.sully-chat-message-content { overflow: visible; }
.sully-bubble-ai, .sully-bubble-user { padding: 13px 16px !important; border-width: 1px !important; }
.sully-bubble-ai {
  border-radius: 0 22px 3px 16px !important;
  border-color: #ded3f79e !important;
  background: linear-gradient(113deg, #b7a6d02b, #222332e8 37%, #393343df) !important;
  box-shadow: inset 3px 0 #e1d5f73d, inset 0 1px #fff3, 5px 5px 0 #b19ad410 !important;
}
.sully-bubble-user {
  border-radius: 22px 0 16px 3px !important;
  background: linear-gradient(112deg, #f0e8f7, #bfacd9 60%, #e9ddf5 100%) !important;
  box-shadow: inset -3px 0 #fff8, 4px 4px 0 #c7afe520 !important;
}
.sully-bubble-group-last::after {
  content: "✳"; right: -7px; bottom: -10px; font-size: 23px;
  color: #e8d9ff; text-shadow: 1px 1px #5c4777, 0 0 11px #af8ae3;
}
.sully-voice-bar { border-radius: 2px 20px 2px 20px !important; box-shadow: 3px 3px 0 #c4a8e62b !important; }
.sully-chat-message:not(:has(.sully-bubble-ai, .sully-bubble-user)) .sully-voice-bar-shell { margin-top: 0 !important; }
.sully-voice-bar-wave-segment { min-height: 3px; }
/* 银紫票券：信息在左，切割轨道和微型印字留在右侧。 */
.sully-chat-transfer-card {
  border-radius: 2px 26px 2px 26px !important;
  padding: 17px 18px 15px !important;
  background:
    repeating-linear-gradient(90deg, #ddd0f529 0 1px, transparent 1px 4px) right 15px bottom 15px/32px 20px no-repeat,
    radial-gradient(ellipse at 106% 9%, #efdeff70, transparent 52%),
    linear-gradient(122deg, #73647e, #343240 53%, #9985ad) !important;
  border-color: #f3e1ffba !important;
  box-shadow: inset 0 1px #fff8, 5px 5px 0 #100f19, 6px 6px 0 #d1bcea70 !important;
}
.sully-chat-transfer-card::before {
  content: ""; position: absolute; width: 150px; height: 60px;
  right: -45px; top: 25px; transform: rotate(-50deg);
  border: 1px solid #f1dcff66; border-radius: 50%;
  box-shadow: 0 0 0 7px #d6baec12, 0 0 0 8px #ebd2ff36; pointer-events: none;
}
.sully-chat-transfer-card::after {
  content: "ORBIT / TRANSFER"; display: block; margin-top: 14px; padding-top: 8px;
  border-top: 1px dashed #ecd9fc77; color: #e5d5f0;
  font: 7px/1.4 ui-monospace, monospace; letter-spacing: .18em; pointer-events: none;
}
.sully-chat-transfer-card .sully-chat-transfer-amount { font: 36px/1.2 Georgia,serif !important; letter-spacing: -1px !important; }
.sully-chat-transfer-header { border-bottom-style: dashed; }
.sully-chat-transfer-icon { border-radius: 2px 9px 2px 9px !important; }
.sully-chat-transfer-watermark { opacity: .09 !important; }
.sully-chat-transfer-status { padding: 2px 7px !important; border: 1px solid #ede0ff66; border-radius: 0 !important; }
.sully-chat-transfer-receipt { border-radius: 2px 14px 2px 14px !important; border-left-width: 3px !important; }
.sully-psyche-card { border-radius: 0 25px 0 15px !important; border-left: 3px double #e2c7ff !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-radius: 2px 23px 2px 14px;
  --sully-card-border: 1px solid #dac4eb96;
  --sully-card-shadow: 4px 4px 0 #100f19, 5px 5px 0 #baa2d03d;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top: 3px double #dcc9eb99; }
.sully-chat-inputbar { border-radius: 24px 0 0 0; border-top: 1px solid #dfc9f394 !important; background: linear-gradient(105deg,#383040f5,#151622fa) !important; }
.sully-chat-input-wrap { border-radius: 2px 18px 2px 18px !important; border-bottom: 3px double #d9c6ef99 !important; }
.sully-chat-actions-button, .sully-chat-send-button { border-radius: 3px 13px 3px 13px !important; }
.sully-chat-send-button { background: linear-gradient(135deg,#ece1fa,#ad92ce 55%,#635279) !important; box-shadow: 3px 3px 0 #a58cbd36 !important; }
/* 日程修改回执：明确覆盖默认浅色主题的每个文字层。 */
.sully-schedule-change {
  color: #f3edff !important; background: #252335 !important;
  border: 1px solid #d6c2ef !important; border-radius: 2px 20px 2px 16px !important;
  box-shadow: 0 10px 30px #08071180, inset 3px 0 #c4a9e6 !important;
  padding: 13px !important;
}
.sully-schedule-change-kicker { color: #f3edff !important; font-size: 12px !important; }
.sully-schedule-change-count { color: #d1c5e0 !important; font-size: 11px !important; }
.sully-schedule-change-mark { color: #241d32 !important; background: #d8c2f2 !important; border-radius: 2px 8px 2px 8px !important; }
.sully-schedule-change-row {
  background: #363145 !important; border: 1px solid #b89ecb40;
  border-radius: 3px 10px 3px 10px !important;
  grid-template-columns: 42px minmax(0,1fr) 14px minmax(0,1.15fr) !important;
  padding: 8px 7px !important;
}
.sully-schedule-change-time { color: #e2cafa !important; font-size: 11px !important; font-variant-numeric: tabular-nums; }
.sully-schedule-change-before { color: #c5b9d3 !important; text-decoration-color: #b4a2c7 !important; }
.sully-schedule-change-arrow { color: #dec4fa !important; }
.sully-schedule-change-after { color: #fff4ff !important; font-weight: 700 !important; }
.sully-schedule-change-before, .sully-schedule-change-after {
  font-size: 12px !important; line-height: 1.65 !important;
  white-space: normal !important; overflow-wrap: anywhere; overflow: visible !important;
}
.sully-schedule-change-shine { display: none !important; }

/* 参考图版：无英文顶栏，圆润玻璃与蓝紫星云。 */
.sully-chat-root {
  background-color: #111522 !important;
  background-image:
    radial-gradient(ellipse at 64% 38%, #d1b6d16b, transparent 23%),
    radial-gradient(ellipse at 72% 26%, #8295f075, transparent 29%),
    radial-gradient(ellipse at 50% 64%, #758cdc63, transparent 28%),
    radial-gradient(ellipse at 12% 108%, #b5c0ff96, transparent 38%),
    radial-gradient(ellipse at 108% 88%, #cbb4dc96, transparent 29%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='290'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23aab8e9' opacity='.16' filter='url(%23n)' d='M0 0h240v290H0z'/%3E%3Cg fill='%23e9e4ff'%3E%3Ccircle cx='19' cy='36' r='.65'/%3E%3Ccircle cx='137' cy='84' r='.55'/%3E%3Ccircle cx='204' cy='237' r='.9'/%3E%3Ccircle cx='92' cy='179' r='.7'/%3E%3Ccircle cx='38' cy='252' r='.45'/%3E%3Cpath opacity='.65' d='M193 39l1 6 6 1-6 1-1 6-1-6-6-1 6-1z'/%3E%3C/g%3E%3C/svg%3E"),
    linear-gradient(145deg,#10131e,#181d30 68%,#222d48) !important;
  background-size: auto,auto,auto,auto,auto,240px 290px,auto !important;
}
.sully-chat-header {
  padding-top: calc(var(--safe-top, 0px) + 17px) !important;
  padding-bottom: 17px !important;
  background: linear-gradient(120deg,#151929e8,#393e678c) !important;
  border: 1px solid #c8beff80 !important; border-top: 0 !important;
  border-radius: 0 0 25px 25px !important;
  box-shadow: inset 0 -1px 1px #e3d8ff73,0 4px 16px #a58bfc1c !important;
}
.sully-chat-header::before, .sully-chat-header::after { content: none !important; }
.sully-chat-name { color:#f4edff !important; font-size:20px !important; letter-spacing:.025em !important; }
.sully-chat-name::after { content:" ✦"; color:#e4d5ff; text-shadow:0 0 10px #c2a8ff; pointer-events:none; }
.sully-chat-avatar { width:48px !important; height:48px !important; border-radius:50% !important; border:1px solid #e0d4ffbd !important; box-shadow:0 0 16px #c9b1ff36 !important; }
.sully-chat-back, .sully-chat-trigger {
  border-radius:50% !important; background:#a8a4da12 !important;
  border:1px solid #c7baff55 !important; box-shadow:inset 0 1px #fff1 !important;
  min-width:36px; min-height:36px;
}
.sully-chat-buffs button { border-radius:12px !important; background:#bcb0ef0f !important; border:1px solid #c0b3ed36 !important; }
.sully-chat-avatar-wrap::before { content:none !important; }
.sully-chat-avatar-wrap::after { content:none !important; }
.sully-chat-message-avatar-img { border-radius:50% !important; border:1px solid #dcd1ffb3 !important; box-shadow:0 0 11px #bba8f636 !important; }
.sully-bubble-ai,.sully-bubble-user {
  padding:12px 15px !important; border-radius:20px !important;
  border:1px solid #e2dbff99 !important;
  box-shadow:inset 0 1px 5px #f1eaff30,0 0 14px #b7a5e920 !important;
}
.sully-bubble-ai { background:linear-gradient(135deg,#252b3dda,#4b507aa8) !important; color:#f3efff !important; border-top-left-radius:5px !important; }
.sully-bubble-user { background:linear-gradient(125deg,#eee6ffed,#b6ade2eb) !important; color:#282641 !important; border-top-right-radius:5px !important; box-shadow:inset 0 1px 6px #fff8,0 0 16px #c4adff4d !important; }
.sully-bubble-group-last::after { content:"✦"; right:-5px; bottom:-7px; color:#fff3ff; font:21px/1 serif; text-shadow:0 0 8px #dac1ff; }
.sully-voice-bar { border-radius:26px !important; background:linear-gradient(120deg,#2e3451df,#7a79b291) !important; border:1px solid #ded4ffae !important; box-shadow:inset 0 0 12px #dad0ff29,0 0 12px #a998ff24 !important; }
.sully-voice-bar-button { width:32px !important;height:32px !important; border-radius:50% !important; background:linear-gradient(140deg,#9e99e8,#6352a5) !important; }
.sully-chat-transfer-card { border-radius:22px !important; background:linear-gradient(130deg,#434b77df,#9e94c399) !important; box-shadow:inset 0 0 18px #dacfff33,0 0 14px #b49afa2e !important; }
.sully-chat-transfer-card::before,.sully-chat-transfer-card::after { content:none !important; }
.sully-chat-transfer-header { border-bottom-style:solid; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font:500 29px/1.3 system-ui,sans-serif !important; letter-spacing:0 !important; }
.sully-chat-transfer-icon { border-radius:50% !important; }
.sully-chat-transfer-receipt,.sully-psyche-card { border-radius:18px !important; border-left-width:1px !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-background:linear-gradient(125deg,#303850df,#646b9896);
  --sully-card-radius:22px; --sully-card-border:1px solid #d5cbffaa;
  --sully-card-shadow:inset 0 0 16px #dfd4ff26,0 0 14px #baacf024;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top:1px solid #d5cbffaa !important; }
.sully-chat-inputbar {
  background:linear-gradient(120deg,#1e263bdc,#666ca98c) !important;
  border:1px solid #cfc6ff85 !important;
  border-radius:30px 30px 0 0 !important;
  box-shadow:inset 0 1px 1px #ffffff24,0 -3px 20px #c4b7ff16 !important;
}
.sully-chat-composer { padding:10px !important; gap:8px !important; align-items:flex-end !important; }
.sully-chat-input-wrap { border:1px solid #c6beed75 !important; border-radius:26px !important; background:#b0b8ef0b !important; box-shadow:inset 0 0 12px #a5b2e916 !important; }
.sully-chat-textarea { padding:10px 12px !important; line-height:24px !important; }
.sully-chat-input-wrap button { color:#c9c4ec !important; }
.sully-chat-actions-button,.sully-chat-send-button { border-radius:50% !important; width:44px !important;height:44px !important; min-width:44px;min-height:44px; }
.sully-chat-actions-button { background:#24294088 !important; border:1px solid #cfc3ff8a !important; }
.sully-chat-send-button { background:linear-gradient(135deg,#b6b0f5,#7975c6) !important; border:1px solid #efe5ffd4 !important; box-shadow:inset 0 0 9px #fff5,0 0 18px #bba3ff60 !important; }

/* 居中肖像顶栏：角色成为视觉中心，两侧保留真实操作。 */
.sully-chat-header {
  padding-top:calc(var(--safe-top,0px) + 15px) !important;
  padding-bottom:15px !important;
  border-radius:0 0 34px 34px !important;
  background:radial-gradient(ellipse at 50% 12%,#b1a2f530,transparent 64%),linear-gradient(115deg,#171c30e8,#292e4ae0) !important;
}
.sully-chat-header .sully-chat-avatar {
  width:44px !important;height:44px !important;
  border:2px solid #e7dcffbd !important;
  box-shadow:0 0 0 4px #c1b0f317,0 0 0 5px #cfc2ff40,0 0 22px #b29cf64a !important;
  margin-bottom:5px;
}
.sully-chat-header .sully-chat-name {
  font-size:18px !important;line-height:1.5 !important;
  letter-spacing:.12em !important; max-width:100%; overflow-wrap:anywhere;
}
.sully-chat-header .sully-chat-name::before { content:"✧ ";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-name::after { content:" ✧";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-status { font-size:10px !important;line-height:1.6 !important; }
.sully-chat-header .sully-chat-back,.sully-chat-header .sully-chat-trigger {
  top:12px !important;bottom:auto !important;
  width:38px;height:38px;min-width:38px;min-height:38px;
  border-color:#c6b9ef45 !important;background:#ccc1f20a !important;
}
.sully-chat-header .sully-chat-token { font-size:8px !important;padding:2px 5px !important;border-radius:9px !important; }
.sully-chat-header .sully-chat-buffs { margin-top:3px; }
.sully-chat-header .sully-chat-buffs button { padding:4px 7px !important; }
.sully-chat-header::after {
  content:"◇" !important;position:absolute;left:50%;right:auto;top:auto;bottom:-8px;
  transform:translateX(-50%);color:#e4d4ff;font:14px/1 serif;
  text-shadow:0 0 8px #c1a6ff;pointer-events:none;
}

/* 横向角色名片：右侧整幅肖像、左侧信息与逐行情绪。 */
.sully-chat-header {
  isolation:isolate; min-height:166px !important;
  padding:calc(var(--safe-top,0px) + 20px) 39% 20px 58px !important;
  border-radius:0 0 23px 23px !important;
  background:linear-gradient(100deg,#171b2ff5 0%,#303653eb 52%,#8e85bda8 100%) !important;
  box-shadow:inset 0 -1px #e0d3ff66,0 5px 22px #090d2226 !important;
}
.sully-chat-header::before,.sully-chat-header::after { content:none !important; }
.sully-chat-header .sully-chat-avatar {
  position:absolute !important; top:var(--safe-top,0px) !important;right:0 !important;
  width:46% !important;height:calc(100% - var(--safe-top,0px)) !important;
  object-fit:cover !important;object-position:50% 35% !important;
  border:0 !important;border-radius:0 0 23px 0 !important;
  margin:0 !important;box-shadow:none !important;opacity:.83;z-index:-1;
  mask-image:linear-gradient(90deg,transparent,#000 42%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 42%);
}
.sully-chat-header .sully-chat-info { position:relative;z-index:1;width:100%; }
.sully-chat-header .sully-chat-name {
  text-align:left !important;font-size:20px !important;letter-spacing:.06em !important;
  line-height:1.4 !important;margin:0 0 5px !important;
  text-shadow:0 1px 8px #11182a8c;
}
.sully-chat-header .sully-chat-name::before,.sully-chat-header .sully-chat-name::after { content:none !important; }
.sully-chat-header .sully-chat-status { justify-content:flex-start !important;gap:7px !important; }
.sully-chat-header .sully-chat-back {
  position:absolute !important;left:12px !important;right:auto !important;
  top:calc(var(--safe-top,0px) + 18px) !important;bottom:auto !important;
  margin:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;
  width:38px;height:38px;z-index:2;
}
.sully-chat-header .sully-chat-trigger {
  position:absolute !important;right:13px !important;left:auto !important;
  top:auto !important;bottom:13px !important;margin:0 !important;
  background:#242b4799 !important;border:1px solid #e0d1ff70 !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs { margin-top:10px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) {
  display:flex !important;flex-direction:column !important;align-items:stretch !important;
  gap:0 !important;white-space:normal !important;overflow:visible !important;padding:0 !important;
}
.sully-chat-header .sully-chat-buffs button {
  display:block !important;width:100% !important;max-width:100% !important;
  text-align:left !important;white-space:normal !important;overflow-wrap:anywhere;
  padding:7px 0 !important;font-size:10px !important;line-height:1.35 !important;
  font-weight:500 !important;letter-spacing:.03em;
  color:#e4ddf7 !important;background:transparent !important;
  border:0 !important;border-top:1px solid #d8c9ff33 !important;border-radius:0 !important;
  box-shadow:none !important;
}

/* 紧凑角色状态栏：两侧留空，肖像仅占右端一小片。 */
.sully-chat-header {
  width:calc(100% - 28px) !important;max-width:380px !important;
  margin:calc(var(--safe-top,0px) + 9px) auto 6px !important;
  min-height:0 !important;padding:10px 92px 10px 40px !important;
  border:1px solid #c9bcf877 !important;border-radius:8px 20px 8px 14px !important;
  background:linear-gradient(105deg,#171e32ed,#303959e6 65%,#8277b195) !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;right:0 !important;width:108px !important;height:100% !important;
  border-radius:0 19px 7px 0 !important;object-position:50% 38% !important;
  opacity:.7;mask-image:linear-gradient(90deg,transparent,#000 54%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 54%);
}
.sully-chat-header .sully-chat-name {
  font-size:15px !important;line-height:1.25 !important;margin:0 0 3px !important;
  letter-spacing:.04em !important;
}
.sully-chat-header .sully-chat-status { font-size:9px !important;line-height:1.2 !important;gap:5px !important; }
.sully-chat-header .sully-chat-back {
  top:8px !important;left:4px !important;width:32px !important;height:32px !important;
  min-width:32px !important;min-height:32px !important;padding:6px !important;
}
.sully-chat-header .sully-chat-trigger {
  right:7px !important;bottom:7px !important;width:28px !important;height:28px !important;
  min-width:28px !important;min-height:28px !important;padding:5px !important;
  border-radius:5px 10px 5px 10px !important;
}
.sully-chat-header .sully-chat-buffs { margin-top:4px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) { flex-direction:row !important;flex-wrap:wrap !important;gap:3px 8px !important; }
.sully-chat-header .sully-chat-buffs button {
  width:auto !important;max-width:100% !important;padding:2px 0 2px 5px !important;
  font-size:8px !important;line-height:1.2 !important;border-top:0 !important;
  border-left:2px solid #c3b0fa80 !important;
}
.sully-chat-header::after {
  content:"" !important;position:absolute;left:40px;right:92px;bottom:-1px;top:auto;
  width:auto;height:2px;transform:none;background:linear-gradient(90deg,#cfbfff,transparent);
  border:0;box-shadow:0 0 6px #bd9eff55;pointer-events:none;
}
/* ACID GOTHIC LACE */
/* Scallop2 adaptation. Scallop2 — CC0 / Public Domain. Source: https://freesvg.org/scallop2 ; supplied SVG preserved in scallop2-source.svg. */
.sully-chat-inputbar {
  margin-top:20px !important;border-radius:0 !important;
  border-top:1px solid #cbb7ec80 !important;
  background:linear-gradient(120deg,#191728f5,#35334ded) !important;
}
.sully-chat-inputbar::before {
  content:"" !important;position:absolute;left:0;right:0;top:-20px;height:20px;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%231c2036%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x;
  pointer-events:none;transform:scaleY(-1);filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-input-wrap {border-color:#bda5db80 !important;background:#c1b0e00b !important;}
.sully-chat-header {
  width:100% !important;max-width:none !important;
  margin:0 !important;
  margin-bottom:24px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 10px) !important;
  border:0 !important;border-bottom:1px solid #c9bcf877 !important;
  border-radius:0 !important;overflow:visible !important;
  box-shadow:inset 0 -1px #e0d3ff33 !important;
}
.sully-chat-header .sully-chat-avatar {
  top:10px !important;right:44px !important;width:68px !important;height:58px !important;
  border-radius:8px !important;opacity:1 !important;z-index:0;
  mask-image:none !important;-webkit-mask-image:none !important;
  clip-path:polygon(14% 0,100% 0,86% 100%,0 100%);
  object-position:50% 30% !important;
}
.sully-chat-header {padding-right:122px !important;background:linear-gradient(105deg,#171e32f5,#333950ec 65%,#79729fbd) !important;}
.sully-chat-header::before {
  content:"" !important;position:absolute;top:8px;right:43px;left:auto;
  width:66px;height:62px;padding:0;border:1px solid #d9c5ff9c;border-radius:8px;
  transform:skewX(-9deg);background:#d3c2ff12;box-shadow:0 0 12px #c9b0ff24;
  pointer-events:none;
}
.sully-chat-header .sully-chat-trigger {
  top:25px !important;bottom:auto !important;right:7px !important;
  border-radius:8px !important;background:#cbb5ff12 !important;
}
.sully-chat-header .sully-chat-back {top:calc(var(--chrome-top,var(--safe-top,0px)) + 8px) !important;}
.sully-chat-header::after {
  content:"" !important;position:absolute;
  left:0 !important;right:0 !important;top:auto !important;bottom:-20px !important;
  width:auto !important;height:20px !important;
  transform:none !important;border:0 !important;box-shadow:none !important;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%231c2036%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x !important;
  pointer-events:none;filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-send-button {
  position:relative;border-radius:12px !important;
  background:linear-gradient(145deg,#e7dcfc,#b7a5d9) !important;
  border:1px solid #f2e8ffcc !important;color:#30283f !important;
  box-shadow:inset 0 1px #fff9,0 3px 8px #0f0d292e !important;
}
.sully-chat-send-button[aria-label="发送文字"] svg {visibility:hidden;}
.sully-chat-send-button[aria-label="发送文字"]::before {
  content:"";position:absolute;inset:10px;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23d9cbed' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 18L18 6M7 6h11v11'/%3E%3C/svg%3E") center/24px 24px no-repeat;
}

/* Compact celestial chrome: flush panel, arched portrait, silver edge light. */
.sully-chat-header {
  padding:12px 116px 12px 40px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:linear-gradient(110deg,#171b30,#1c2036 70%,#34324d) !important;
  border-top:1px solid #b9abd34d !important;
  border-bottom:1px solid #b9abd363 !important;
  box-shadow:inset 0 1px 0 #e4d9ff0d !important;
}
.sully-chat-header .sully-chat-avatar {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 9px) !important;right:43px !important;
  width:54px !important;height:60px !important;
  border-radius:50% 50% 44% 44% !important;clip-path:none !important;
  border:1px solid #c8b5df9c !important;
  box-shadow:0 0 10px #cbb3ed1f !important;object-position:50% 35% !important;
}
.sully-chat-header::before {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 5px) !important;right:39px !important;
  width:62px !important;height:68px !important;box-sizing:border-box;
  border:1px solid #b8a2d363 !important;border-radius:50% 50% 44% 44% !important;
  transform:none !important;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 26px) !important;
  border-radius:50% !important;background:transparent !important;
  border:1px solid #b8a2d34d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-back {border:0 !important;background:none !important;box-shadow:none !important;}
.sully-chat-header .sully-chat-name {font-size:16px !important;letter-spacing:.08em !important;}
.sully-chat-inputbar {background:#1c2036 !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel {border-top:0 !important;}
.sully-chat-transfer-card {
  width:218px !important;max-width:100% !important;padding:12px !important;
  border-radius:16px !important;background:linear-gradient(125deg,#252a44,#39344f) !important;
  border:1px solid #bda5da80 !important;box-shadow:inset 0 1px #e8d7ff17,0 0 8px #c5a5ed17 !important;
}
.sully-chat-transfer-header {padding-bottom:6px !important;margin-bottom:6px !important;gap:8px !important;}
.sully-chat-transfer-card .sully-chat-transfer-icon {padding:4px !important;width:28px !important;height:28px !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount {font-size:24px !important;line-height:1.2 !important;margin:8px 0 6px !important;}
.sully-chat-transfer-note {font-size:11px !important;padding:0 !important;margin:0 0 7px !important;}

/* Integrated character portrait: compact edge-to-edge nameplate. */
.sully-chat-header {
  padding:12px 112px 11px 42px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:#1c2036 !important;border-top:0 !important;
  border-bottom:1px solid #bca8dd4d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;bottom:0 !important;right:0 !important;
  width:38% !important;height:100% !important;
  border:0 !important;border-radius:0 !important;box-shadow:none !important;
  object-fit:cover !important;object-position:50% 38% !important;
  opacity:.58 !important;clip-path:none !important;
  mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
  -webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
}
.sully-chat-header::before {
  content:"✦" !important;top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  right:111px !important;width:14px !important;height:14px !important;
  border:0 !important;border-radius:0 !important;transform:none !important;
  color:#d5c3edb3;font:14px/1 serif;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-name {
  font-family:"Noto Serif SC","Songti SC","SimSun",serif !important;
  font-size:18px !important;font-weight:600 !important;letter-spacing:.1em !important;
  line-height:1.3 !important;margin-bottom:3px !important;
}
.sully-chat-header .sully-chat-status {color:#c0b6d4 !important;gap:7px !important;}
.sully-chat-header .sully-chat-back {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 13px) !important;left:6px !important;
  color:#d4c6e6 !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(50% + var(--chrome-top,var(--safe-top,0px)) / 2) !important;right:8px !important;bottom:auto !important;
  transform:translateY(-50%) !important;width:36px !important;height:36px !important;
  display:flex !important;align-items:center !important;justify-content:center !important;padding:8px !important;
  background:#1c2036c9 !important;border:1px solid #c3aed866 !important;
  border-radius:50% !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs {margin-top:6px !important;}
.sully-chat-header .sully-chat-buffs button {font-size:9px !important;line-height:1.4 !important;}

/* Preserve component geometry: the theme edge must not add an outer box. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-border:0 solid transparent;
  --sully-card-shadow:inset 0 0 0 1px #d5cbff80,inset 0 0 16px #dfd4ff26,0 0 10px #baacf01a;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface {
  border:0 !important;padding:0 !important;
}

/* Unframed send glyph and one-line character identity / token count. */
.sully-chat-send-button {
  border:0 !important;background:transparent !important;box-shadow:none !important;
  border-radius:0 !important;color:#d9cbed !important;
}
.sully-chat-send-button:hover {box-shadow:none !important;}
.sully-chat-header .sully-chat-buffs button {
  color:#d3c5e7 !important;
  filter:grayscale(1) sepia(.3) hue-rotate(205deg) saturate(.7);
}
.sully-chat-header .sully-chat-info {
  display:grid !important;grid-template-columns:minmax(0,max-content) auto;justify-content:start;
  align-items:center !important;column-gap:10px;row-gap:0;
}
.sully-chat-header .sully-chat-info > .sully-chat-name {
  grid-column:1;grid-row:1;margin:0 !important;
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
.sully-chat-header .sully-chat-info > .sully-chat-status {
  grid-column:2;grid-row:1;gap:4px !important;justify-self:start;
}
.sully-chat-header .sully-chat-status > .sully-chat-online-status {display:none !important;}
.sully-chat-header .sully-chat-token {
  border:0 !important;border-left:1px solid #b7a3cc66 !important;
  border-radius:0 !important;background:none !important;box-shadow:none !important;
  padding:0 0 0 9px !important;font-size:11px !important;line-height:17px !important;
  letter-spacing:.04em;color:#bbaece !important;font-variant-numeric:tabular-nums;
}
.sully-chat-header .sully-chat-info > :not(.sully-chat-name):not(.sully-chat-status) {
  grid-column:1/-1;
}
.sully-chat-header .sully-chat-buffs {margin-top:5px !important;}

/* Compact collaboration attachment and bare utility icons. */
.sully-chat-card[data-card-kind="collaboration_file"] {--sully-card-radius:14px;}
.sully-chat-actions-button,
.sully-chat-header .sully-chat-trigger {
  background:transparent !important;border:0 !important;box-shadow:none !important;
}
.sully-chat-actions-button:hover,
.sully-chat-header .sully-chat-trigger:hover {background:transparent !important;box-shadow:none !important;}
.sully-collaboration-file {
  width:236px !important;max-width:100% !important;
  border-radius:14px !important;box-shadow:none !important;
}
.sully-collaboration-file > span:first-child {padding:10px !important;gap:8px !important;}
.sully-collaboration-file-icon {width:30px !important;height:36px !important;border-radius:8px !important;}
.sully-collaboration-file-icon > svg {width:20px !important;height:20px !important;}
.sully-collaboration-file-name {font-size:12px !important;line-height:1.35 !important;font-weight:500 !important;}
.sully-collaboration-file-detail {font-size:10px !important;margin-top:4px !important;}
.sully-collaboration-file-action {width:24px !important;height:28px !important;border:0 !important;background:none !important;}
.sully-collaboration-file > span:last-child {padding:5px 10px !important;font-size:9px !important;letter-spacing:.04em !important;}
.sully-psyche-status {color:#fff !important;opacity:1 !important;}
.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#f0edff !important;}
.sully-chat-header .sully-chat-extra-action {color:#f0edff !important;background:#dbceff14 !important;border-color:#d8cbff40 !important;}
.sully-chat-switch-item {background:#303249 !important;border-color:transparent !important;box-shadow:none !important;}
.sully-chat-switch-item[data-active="true"] {background:#3b3c56 !important;border-color:#bca8dd66 !important;}
.sully-chat-switch-name {color:#eee5f7 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#b9adc9 !important;}
/* Keep the original icon tile / caption layout, with no rectangular button slab. */
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {
  background:#d3c3ff12 !important;border-color:#d3c3ff26 !important;box-shadow:none !important;
}
/* HTML and custom-art event cards own their presentation; do not frame them with the theme shell. */
.sully-chat-card:is([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"]) .sully-chat-card-surface {
  background:transparent !important;border:0 !important;box-shadow:none !important;overflow:visible !important;
}
`},yn={format:bn,version:mn,name:xn,parts:gn},Cn="sullyos-chat-decoration",vn=1,wn="星轨 · 雾紫",kn={layout:{chatAvatarMode:"grouped",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatBubbleStyle:"modern",chatMessageSpacing:"spacious",chatShowTimestamp:"always",chatHeaderStyle:"default",chatInputStyle:"rounded",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatSendButtonStyle:"circle",chatModuleAlign:"center",chatHideHeaderBuffs:!1},bubbles:{id:"acid-orbit-lavender",name:"雾紫星轨",type:"custom",user:{textColor:"#493958",backgroundColor:"#dcc9f0",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#eee5f7",voiceBarActiveBg:"#ded0ee",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#9478af",voiceBarTextColor:"#584367"},ai:{textColor:"#493958",backgroundColor:"#f5effa",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#eee5f7",voiceBarActiveBg:"#ded0ee",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#9478af",voiceBarTextColor:"#584367"}},background:{image:null,style:"plain"},psyche:{styleId:"stellar"},css:`/* ACID ORBIT / 酸性星轨 — SullyOS 完整聊天装扮
   银白细框 · 液态冷紫 · 深空。所有素材均为本地 CSS，无外链。
   导入 JSON 获得配套气泡与布局；CSS 也可独立粘贴至白框编辑器。 */
.sully-chat-root {
  --acid-ink: #10121f;
  --acid-text: #f0edff;
  --acid-muted: #bcb6d9;
  --acid-line: rgba(231,224,255,.43);
  --acid-violet: #c2b0ff;
  color: #f0edff !important;
  background-color: #10121f !important;
  background-image:
    radial-gradient(ellipse at 0% 82%, #8578d752, transparent 43%),
    radial-gradient(ellipse at 105% 12%, #787fd64a, transparent 39%),
    radial-gradient(circle at 32% 18%, #f4edff99 0 .7px, transparent 1px),
    radial-gradient(circle at 78% 61%, #c7bdff99 0 .6px, transparent 1px),
    radial-gradient(circle at 48% 79%, #f7edff66 0 .5px, transparent 1px),
    linear-gradient(155deg, #11131f, #171829 62%, #23253c) !important;
  background-size: auto, auto, 113px 157px, 163px 211px, 79px 131px, auto !important;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.sully-chat-header {
  padding-bottom: 27px !important;
  background: linear-gradient(115deg, #171927ed, #292b43e8) !important;
  color: #f0edff !important;
  border-bottom: 1px solid #e6deff4f !important;
  box-shadow: 0 8px 28px #00000026, inset 0 -1px #ffffff0a !important;
  overflow: visible !important;
}
.sully-chat-header::after {
  content: "ACID ORBIT  /  PRIVATE FREQUENCY";
  position: absolute; left: 18px; bottom: 7px; color: #c9c1e6;
  font: 8px/1.5 ui-monospace, monospace; letter-spacing: .22em;
  pointer-events: none;
}
.sully-chat-name { color: #f5f1ff !important; letter-spacing: .06em; }
.sully-chat-status, .sully-chat-token { color: #c3badf !important; }
.sully-chat-token { background: #d3c2ff16 !important; border: 1px solid #d3c2ff33 !important; }
.sully-chat-back, .sully-chat-trigger {
  color: #f3edff !important; background: #dbceff12 !important;
  border: 1px solid #d8cbff40 !important; border-radius: 50% !important;
}
.sully-chat-avatar, .sully-chat-message-avatar-img {
  border: 1px solid #efe9ffc9 !important;
  box-shadow: 0 0 0 3px #c6b3ff12, 0 0 15px #bba2ff2b !important;
}
.sully-chat-avatar-wrap { overflow: visible !important; }
.sully-chat-avatar-wrap::after {
  content: "✧"; position: absolute; right: -5px; bottom: -8px;
  color: #f3edff; font-size: 23px; line-height: 1;
  text-shadow: 0 0 9px #bba2ff; pointer-events: none;
}
.sully-chat-buffs button {
  color: #ded4ff !important; background: #b69ae915 !important;
  border: 1px solid #cbbcf536 !important; box-shadow: none !important;
}
.sully-chat-message { color: #c4bddb; }
.sully-chat-message-content { min-width: 0; }
.sully-chat-message-sender { color: #c9c1e4 !important; letter-spacing: .05em; }
.sully-bubble-ai, .sully-bubble-user {
  position: relative; border: 1px solid #e4dbff6b !important;
  padding: 12px 16px !important; font-size: 14px; line-height: 1.8;
  overflow-wrap: anywhere; word-break: normal;
  box-shadow: inset 0 1px 0 #ffffff2e, inset 0 -5px 15px #a79add10, 0 5px 20px #00000020 !important;
}
.sully-bubble-ai {
  color: #f1edff !important;
  background: linear-gradient(135deg, #383b53e8, #202332eb 70%, #3e3b58df) !important;
  border-radius: 5px 21px 21px 21px !important;
}
.sully-bubble-user {
  color: #25223f !important;
  background: linear-gradient(120deg, #eee7ff, #bfb3e9 68%, #d8cefa) !important;
  border-color: #f9f5ffd9 !important;
  border-radius: 21px 5px 21px 21px !important;
  box-shadow: inset 0 1px 4px #ffffffa8, 0 0 19px #b69aff26 !important;
}
.sully-bubble-ai::before, .sully-bubble-user::before { content: none !important; }
.sully-bubble-group-last::after {
  content: "✦"; position: absolute; bottom: -8px; right: 9px;
  color: #fff5ff; font: 16px/1 serif; text-shadow: 0 0 8px #a98bff;
  pointer-events: none;
}
.sully-emoji-msg { object-fit: contain; }
.sully-chat-system, .sully-chat-interaction {
  color: #cfc5ea !important; background: #171828b8 !important;
  border: 1px solid #d6c8ff2b !important; border-radius: 12px !important;
}
/* 语音：播放、等待、字幕共用同一套银紫材质。 */
.sully-voice-bar {
  color: #f4efff !important;
  background: linear-gradient(110deg, #34344f, #202236) !important;
  border: 1px solid #ddd2ff8a !important; border-radius: 22px !important;
  box-shadow: inset 0 0 14px #d5c7ff19, 0 0 12px #b9a1ff13 !important;
  min-height: 43px;
}
.sully-voice-bar-button {
  color: #fff !important; background: linear-gradient(140deg, #b4a0f3, #7764bc) !important;
  border: 1px solid #eadfff99; box-shadow: 0 0 11px #b69cf54d !important;
}
.sully-voice-bar-wave-segment { background: #e2d6ff !important; }
.sully-voice-bar-toggle { color: #eee4ff !important; background: #eee4ff1f !important; }
.sully-voice-bar-transcript {
  color: #e4daff !important; background: #1b1c31 !important;
  border: 1px solid #c9b6ff40; border-radius: 12px !important; overflow-wrap: anywhere;
}
/* 转账：状态保留原文字，另以边线区分。 */
.sully-chat-transfer-card, .sully-chat-transfer-receipt {
  color: #f3edff !important;
  background: radial-gradient(ellipse at 105% 105%, #c4aaff65, transparent 60%), linear-gradient(135deg, #57517b, #30364f 55%, #51486d) !important;
  border: 1px solid #e2d5ffb8 !important; border-radius: 22px 6px 22px 6px !important;
  box-shadow: inset 0 0 18px #dfceff21, 0 0 18px #bca3ff24 !important;
  max-width: 100%; overflow-wrap: anywhere;
}
.sully-chat-transfer-card { padding: 18px !important; }
.sully-chat-transfer-header { padding-bottom: 10px; border-bottom: 1px solid #ecdeff30; }
.sully-chat-transfer-brand { color: #f1eaff !important; letter-spacing: .1em; font-size: 11px !important; }
.sully-chat-transfer-icon {
  color: #faf5ff !important; background: #d6c6ff24 !important;
  border: 1px solid #e5d4ff7a; box-shadow: 0 0 15px #baa0ff35;
}
.sully-chat-transfer-watermark { color: #e5d8ff !important; opacity: .14 !important; transform: rotate(-16deg); }
.sully-chat-transfer-amount { color: #fbf6ff !important; font-variant-numeric: tabular-nums; letter-spacing: .02em !important; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font-size: 29px !important; font-weight: 500 !important; margin: 13px 0 9px !important; }
.sully-chat-transfer-note {
  color: #e1d5f5 !important; white-space: normal !important;
  overflow: visible !important; overflow-wrap: anywhere; font-size: 12px !important;
}
.sully-chat-transfer-recipient { color: #dbd0ef !important; }
.sully-chat-transfer-status { color: #fff2ff !important; background: #e2d4ff20 !important; border-radius: 5px !important; }
.sully-chat-transfer-card[data-status="accepted"], .sully-chat-transfer-receipt[data-status="accepted"] { border-color: #bce5df !important; }
.sully-chat-transfer-card[data-status="returned"], .sully-chat-transfer-receipt[data-status="returned"] { border-color: #b5b3c6 !important; background: linear-gradient(135deg, #454458, #292c3e) !important; }
.sully-chat-transfer-overlay { background: #0a0b19bf !important; }
.sully-chat-transfer-dialog { background: #232438 !important; color: #f0eaff !important; border: 1px solid #d3c4ff91; }
.sully-chat-transfer-dialog div, .sully-chat-transfer-dialog span { background: transparent !important; color: inherit !important; }
.sully-chat-transfer-dialog button { background: #3c3b55 !important; color: #f3edff !important; border: 1px solid #d6c7ff70; min-height: 44px; }
.sully-chat-transfer-dialog .sully-chat-transfer-accept { background: linear-gradient(120deg, #d9c7ff, #ac9bdd) !important; color: #231e39 !important; }
/* 心象：保留原有折叠/展开，不覆盖其交互结构。 */
.sully-psyche-card {
  background: linear-gradient(125deg, #24253cf5, #171c2bf5) !important;
  color: #e9e1ff !important; border: 1px solid #d2c4ff6b !important;
  border-radius: 4px 20px 4px 20px !important;
  box-shadow: inset 3px 0 #c6afff80, 0 0 20px #a89ade14 !important;
}
.sully-psyche-title, .sully-psyche-subtitle { color: #d5c3ff !important; letter-spacing: .16em !important; }
.sully-psyche-preview, .sully-psyche-body { color: #ddd4f1 !important; line-height: 1.9 !important; overflow-wrap: anywhere; }
/* 用户要求全套 card：所有已开放种类统一外壳。HTML 沙盒内容保持自身样式。 */
.sully-chat-card[data-card-kind] {
  --sully-card-background: linear-gradient(135deg, #32344beF, #1d2235f5);
  --sully-card-color: #ece5ff;
  --sully-card-border: 1px solid #ddd0ff80;
  --sully-card-radius: 18px 5px 18px 5px;
  --sully-card-shadow: inset 0 1px 0 #fff2, 0 6px 22px #0002;
}
.sully-chat-card[data-card-kind] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {
  background-color: transparent !important; background-image: none !important;
  color: #e6dff6 !important; border-color: #d1c0f43b !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {
  background-color: #ffffff !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {
  background-color: #c9b1bd !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) { color: #fff4ff !important; }
.sully-chat-card[data-card-kind] .sully-chat-card-content button {
  border-radius: 9px !important;
}
.sully-chat-card[data-card-kind="transfer"] { --sully-card-background: transparent; --sully-card-border: 0; --sully-card-shadow: none; }
.sully-chat-card[data-card-kind="transfer"] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind="music_card"] { --sully-card-background: linear-gradient(125deg, #514567, #23263f 70%); }
.sully-chat-card[data-card-kind="score_card"] { --sully-card-background: linear-gradient(120deg, #34344a, #49405d); }
.sully-chat-card[data-card-kind="world_card"], .sully-chat-card[data-card-kind="vr_card"] { --sully-card-background: radial-gradient(ellipse at top right, #71729270, transparent), #202737; }
.sully-collaboration-file { color: #f2ebff !important; background: transparent !important; border-color: #d2c3ff70 !important; border-radius: 16px !important; }
.sully-collaboration-file-icon { color: #d9c6ff !important; }
.sully-collaboration-file-name { color: #f6efff !important; overflow-wrap: anywhere; }
.sully-collaboration-file-detail, .sully-collaboration-file-meta { color: #bdb3d6 !important; }
.sully-collaboration-file-action { color: #f3eaff !important; border: 1px solid #c9b2ff66; border-radius: 9px; }
.sully-schedule-change { color: #e7dcff !important; background: #2c2b42 !important; border: 1px solid #d5c2ff6b !important; }
/* 输入区保留应用的 safe-bottom，不固定高度、不盖住功能面板。 */
.sully-chat-inputbar { color: #e9e2ff !important; background: linear-gradient(0deg, #25273bf5, #171b2df5) !important; border-top: 1px solid #ded2ff45 !important; }
.sully-chat-composer { gap: 8px !important; }
.sully-chat-input-wrap {
  background: #d5c6ff0e !important; border: 1px solid #e2d5ff75 !important;
  border-radius: 25px !important; box-shadow: inset 0 0 14px #bbafff12 !important;
}
.sully-chat-textarea { color: #f0e9ff !important; background: transparent !important; font-size: 16px !important; caret-color: #dccbff; }
.sully-chat-textarea::placeholder { color: #afa6c9 !important; }
.sully-chat-actions-button { color: #ede4ff !important; background: #b6a2eb14 !important; border: 1px solid #d3c2ff73 !important; border-radius: 50% !important; }
.sully-chat-send-button {
  color: #fffaff !important; background: linear-gradient(135deg, #c0b0f0, #7866b8) !important;
  border: 1px solid #e1d6ffbf !important; box-shadow: inset 0 0 9px #fff4, 0 0 17px #aa8eff52 !important;
}
.sully-chat-panel, .sully-chat-emoji-suggestions, .sully-chat-auto-reply { background: #242638 !important; color: #e7def7 !important; border-color: #c1addc4d !important; }
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) { color: #e7def7 !important; background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel button div:not(.sully-chat-badge-dot), .sully-chat-panel button span:not(.sully-chat-swatch-dot):not(.sully-chat-badge-dot) { color: inherit !important; background-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-search { color: #e7def7 !important; background: #191b2b !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel .sully-chat-bubble-search::placeholder { color: #9c92b8 !important; }
.sully-chat-panel .sully-chat-bubble-pill { background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; color: #e7def7 !important; }
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) { color: inherit !important; background: transparent !important; border-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"], .sully-chat-panel .sully-chat-bubble-chip[data-active="true"] { background: #6d5aa8 !important; border-color: #cbb8ff !important; color: #ffffff !important; }
.sully-chat-panel .sully-chat-bubble-danger { background: #dc2626 !important; color: #ffffff !important; border-color: #f87171 !important; }
.sully-chat-panel .sully-chat-page-dot { background: #d3c3ff40 !important; border: 0 !important; padding: 0 !important; }
.sully-chat-panel .sully-chat-page-dot[data-active="true"] { background: #dccbff !important; }
.sully-chat-root :is(button,a,textarea):focus-visible { outline: 2px solid #e4d1ff !important; outline-offset: 3px; }
.sully-chat-send-button, .sully-chat-actions-button, .sully-chat-transfer-card { transition: transform .18s ease, box-shadow .18s ease !important; }
@media (hover:hover) {
  .sully-chat-send-button:hover, .sully-chat-actions-button:hover { transform: translateY(-2px); }
  .sully-chat-transfer-card:hover { transform: translateY(-2px); box-shadow: inset 0 0 18px #dfceff21, 0 0 24px #bca3ff45 !important; }
}
@media (prefers-reduced-motion:reduce) {
  .sully-chat-root :is(button,a), .sully-chat-transfer-card, .sully-voice-bar-wave-segment { animation: none !important; transition: none !important; }
}

/* SECOND CONTACT — 非对称轨道通讯舱。 */
.sully-chat-root {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='430' height='860' viewBox='0 0 430 860'%3E%3Cg fill='none' stroke='%23c9b7fc' stroke-opacity='.22'%3E%3Cellipse cx='378' cy='358' rx='103' ry='346' transform='rotate(32 378 358)'/%3E%3Cellipse cx='378' cy='358' rx='113' ry='358' transform='rotate(32 378 358)'/%3E%3Cpath d='M16 0V860M414 0V860M0 718H430' stroke-dasharray='2 9'/%3E%3C/g%3E%3Cg fill='%23e7d6ff' fill-opacity='.5'%3E%3Cpath d='M337 87l3 16 15 3-15 3-3 16-3-16-15-3 15-3zM47 641l2 11 11 2-11 2-2 11-2-11-11-2 11-2z'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(ellipse at 104% 52%, #b6a1f340, transparent 48%),
    radial-gradient(ellipse at -5% 89%, #76679a4d, transparent 42%),
    linear-gradient(148deg, #0d0e17, #202031 75%, #171822) !important;
  background-size: 100% auto, auto, auto, auto !important;
}
.sully-chat-header {
  position: relative !important; isolation: isolate;
  padding-top: calc(var(--safe-top, 0px) + 86px) !important;
  padding-bottom: 24px !important;
  background: linear-gradient(165deg, #c7b8e51a, #0d0e19d9 72%) !important;
  border-bottom: 1px solid #ddd3ec9c !important;
  border-radius: 0 0 34px 0 !important;
}
.sully-chat-header::before {
  content: "Acid Orbit"; position: absolute; left: 19px;
  top: calc(var(--safe-top, 0px) + 8px); right: 12px; height: 69px;
  color: #e5ddf1; font: italic 55px/.98 Georgia, "Times New Roman", serif;
  letter-spacing: -4px; padding: 3px 0 10px;
  border-bottom: 1px solid #d5c4ee42;
  text-shadow: 1px 1px #17131f, -1px -1px #fff8, 0 0 28px #b497ff40;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='116' height='72' viewBox='0 0 116 72'%3E%3Cg fill='none' stroke='%23dfd5f6'%3E%3Cellipse cx='61' cy='36' rx='52' ry='15' transform='rotate(-32 61 36)'/%3E%3Cellipse cx='61' cy='36' rx='25' ry='30' transform='rotate(28 61 36)'/%3E%3C/g%3E%3Cpath fill='%23f7edff' d='M61 9l4 22 20 5-20 4-4 24-4-24-20-4 20-5z'/%3E%3C/svg%3E") right center/100px 64px no-repeat;
  pointer-events: none;
}
.sully-chat-header::after { content: "◈  PRIVATE LINK     /     ACID ORBIT"; left: 20px; font-size: 7px; letter-spacing: .26em; }
.sully-chat-name { font-size: 18px !important; letter-spacing: .15em; }
.sully-chat-back, .sully-chat-trigger { border-radius: 3px 12px 3px 12px !important; }
.sully-chat-buffs button { border-radius: 2px !important; }
/* 与气泡实际顶边严格对齐，覆盖布局微调中的 top:-.5rem。 */
.sully-chat-root .sully-chat-message-ai > .sully-chat-message-avatar-slot,
.sully-chat-root .sully-chat-message-user > .sully-chat-message-avatar-slot {
  top: 0 !important; bottom: auto !important; transform: none !important;
}
.sully-chat-avatar-wrap::before {
  content: ""; position: absolute; inset: -4px;
  border: 1px solid #cbb9e67d; border-radius: 4px 13px 4px 13px;
  transform: rotate(-9deg); pointer-events: none;
}
.sully-chat-avatar-wrap::after { content: "+"; bottom: -5px; right: -6px; font: 16px/1 monospace; }
.sully-chat-message-avatar-img { border-radius: 3px 10px 3px 10px !important; }
.sully-chat-message-content { overflow: visible; }
.sully-bubble-ai, .sully-bubble-user { padding: 13px 16px !important; border-width: 1px !important; }
.sully-bubble-ai {
  border-radius: 0 22px 3px 16px !important;
  border-color: #ded3f79e !important;
  background: linear-gradient(113deg, #b7a6d02b, #222332e8 37%, #393343df) !important;
  box-shadow: inset 3px 0 #e1d5f73d, inset 0 1px #fff3, 5px 5px 0 #b19ad410 !important;
}
.sully-bubble-user {
  border-radius: 22px 0 16px 3px !important;
  background: linear-gradient(112deg, #f0e8f7, #bfacd9 60%, #e9ddf5 100%) !important;
  box-shadow: inset -3px 0 #fff8, 4px 4px 0 #c7afe520 !important;
}
.sully-bubble-group-last::after {
  content: "✳"; right: -7px; bottom: -10px; font-size: 23px;
  color: #e8d9ff; text-shadow: 1px 1px #5c4777, 0 0 11px #af8ae3;
}
.sully-voice-bar { border-radius: 2px 20px 2px 20px !important; box-shadow: 3px 3px 0 #c4a8e62b !important; }
.sully-chat-message:not(:has(.sully-bubble-ai, .sully-bubble-user)) .sully-voice-bar-shell { margin-top: 0 !important; }
.sully-voice-bar-wave-segment { min-height: 3px; }
/* 银紫票券：信息在左，切割轨道和微型印字留在右侧。 */
.sully-chat-transfer-card {
  border-radius: 2px 26px 2px 26px !important;
  padding: 17px 18px 15px !important;
  background:
    repeating-linear-gradient(90deg, #ddd0f529 0 1px, transparent 1px 4px) right 15px bottom 15px/32px 20px no-repeat,
    radial-gradient(ellipse at 106% 9%, #efdeff70, transparent 52%),
    linear-gradient(122deg, #73647e, #343240 53%, #9985ad) !important;
  border-color: #f3e1ffba !important;
  box-shadow: inset 0 1px #fff8, 5px 5px 0 #100f19, 6px 6px 0 #d1bcea70 !important;
}
.sully-chat-transfer-card::before {
  content: ""; position: absolute; width: 150px; height: 60px;
  right: -45px; top: 25px; transform: rotate(-50deg);
  border: 1px solid #f1dcff66; border-radius: 50%;
  box-shadow: 0 0 0 7px #d6baec12, 0 0 0 8px #ebd2ff36; pointer-events: none;
}
.sully-chat-transfer-card::after {
  content: "ORBIT / TRANSFER"; display: block; margin-top: 14px; padding-top: 8px;
  border-top: 1px dashed #ecd9fc77; color: #e5d5f0;
  font: 7px/1.4 ui-monospace, monospace; letter-spacing: .18em; pointer-events: none;
}
.sully-chat-transfer-card .sully-chat-transfer-amount { font: 36px/1.2 Georgia,serif !important; letter-spacing: -1px !important; }
.sully-chat-transfer-header { border-bottom-style: dashed; }
.sully-chat-transfer-icon { border-radius: 2px 9px 2px 9px !important; }
.sully-chat-transfer-watermark { opacity: .09 !important; }
.sully-chat-transfer-status { padding: 2px 7px !important; border: 1px solid #ede0ff66; border-radius: 0 !important; }
.sully-chat-transfer-receipt { border-radius: 2px 14px 2px 14px !important; border-left-width: 3px !important; }
.sully-psyche-card { border-radius: 0 25px 0 15px !important; border-left: 3px double #e2c7ff !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-radius: 2px 23px 2px 14px;
  --sully-card-border: 1px solid #dac4eb96;
  --sully-card-shadow: 4px 4px 0 #100f19, 5px 5px 0 #baa2d03d;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top: 3px double #dcc9eb99; }
.sully-chat-inputbar { border-radius: 24px 0 0 0; border-top: 1px solid #dfc9f394 !important; background: linear-gradient(105deg,#383040f5,#151622fa) !important; }
.sully-chat-input-wrap { border-radius: 2px 18px 2px 18px !important; border-bottom: 3px double #d9c6ef99 !important; }
.sully-chat-actions-button, .sully-chat-send-button { border-radius: 3px 13px 3px 13px !important; }
.sully-chat-send-button { background: linear-gradient(135deg,#ece1fa,#ad92ce 55%,#635279) !important; box-shadow: 3px 3px 0 #a58cbd36 !important; }
/* 日程修改回执：明确覆盖默认浅色主题的每个文字层。 */
.sully-schedule-change {
  color: #f3edff !important; background: #252335 !important;
  border: 1px solid #d6c2ef !important; border-radius: 2px 20px 2px 16px !important;
  box-shadow: 0 10px 30px #08071180, inset 3px 0 #c4a9e6 !important;
  padding: 13px !important;
}
.sully-schedule-change-kicker { color: #f3edff !important; font-size: 12px !important; }
.sully-schedule-change-count { color: #d1c5e0 !important; font-size: 11px !important; }
.sully-schedule-change-mark { color: #241d32 !important; background: #d8c2f2 !important; border-radius: 2px 8px 2px 8px !important; }
.sully-schedule-change-row {
  background: #363145 !important; border: 1px solid #b89ecb40;
  border-radius: 3px 10px 3px 10px !important;
  grid-template-columns: 42px minmax(0,1fr) 14px minmax(0,1.15fr) !important;
  padding: 8px 7px !important;
}
.sully-schedule-change-time { color: #e2cafa !important; font-size: 11px !important; font-variant-numeric: tabular-nums; }
.sully-schedule-change-before { color: #c5b9d3 !important; text-decoration-color: #b4a2c7 !important; }
.sully-schedule-change-arrow { color: #dec4fa !important; }
.sully-schedule-change-after { color: #fff4ff !important; font-weight: 700 !important; }
.sully-schedule-change-before, .sully-schedule-change-after {
  font-size: 12px !important; line-height: 1.65 !important;
  white-space: normal !important; overflow-wrap: anywhere; overflow: visible !important;
}
.sully-schedule-change-shine { display: none !important; }

/* 参考图版：无英文顶栏，圆润玻璃与蓝紫星云。 */
.sully-chat-root {
  background-color: #111522 !important;
  background-image:
    radial-gradient(ellipse at 64% 38%, #d1b6d16b, transparent 23%),
    radial-gradient(ellipse at 72% 26%, #8295f075, transparent 29%),
    radial-gradient(ellipse at 50% 64%, #758cdc63, transparent 28%),
    radial-gradient(ellipse at 12% 108%, #b5c0ff96, transparent 38%),
    radial-gradient(ellipse at 108% 88%, #cbb4dc96, transparent 29%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='290'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23aab8e9' opacity='.16' filter='url(%23n)' d='M0 0h240v290H0z'/%3E%3Cg fill='%23e9e4ff'%3E%3Ccircle cx='19' cy='36' r='.65'/%3E%3Ccircle cx='137' cy='84' r='.55'/%3E%3Ccircle cx='204' cy='237' r='.9'/%3E%3Ccircle cx='92' cy='179' r='.7'/%3E%3Ccircle cx='38' cy='252' r='.45'/%3E%3Cpath opacity='.65' d='M193 39l1 6 6 1-6 1-1 6-1-6-6-1 6-1z'/%3E%3C/g%3E%3C/svg%3E"),
    linear-gradient(145deg,#10131e,#181d30 68%,#222d48) !important;
  background-size: auto,auto,auto,auto,auto,240px 290px,auto !important;
}
.sully-chat-header {
  padding-top: calc(var(--safe-top, 0px) + 17px) !important;
  padding-bottom: 17px !important;
  background: linear-gradient(120deg,#151929e8,#393e678c) !important;
  border: 1px solid #c8beff80 !important; border-top: 0 !important;
  border-radius: 0 0 25px 25px !important;
  box-shadow: inset 0 -1px 1px #e3d8ff73,0 4px 16px #a58bfc1c !important;
}
.sully-chat-header::before, .sully-chat-header::after { content: none !important; }
.sully-chat-name { color:#f4edff !important; font-size:20px !important; letter-spacing:.025em !important; }
.sully-chat-name::after { content:" ✦"; color:#e4d5ff; text-shadow:0 0 10px #c2a8ff; pointer-events:none; }
.sully-chat-avatar { width:48px !important; height:48px !important; border-radius:50% !important; border:1px solid #e0d4ffbd !important; box-shadow:0 0 16px #c9b1ff36 !important; }
.sully-chat-back, .sully-chat-trigger {
  border-radius:50% !important; background:#a8a4da12 !important;
  border:1px solid #c7baff55 !important; box-shadow:inset 0 1px #fff1 !important;
  min-width:36px; min-height:36px;
}
.sully-chat-buffs button { border-radius:12px !important; background:#bcb0ef0f !important; border:1px solid #c0b3ed36 !important; }
.sully-chat-avatar-wrap::before { content:none !important; }
.sully-chat-avatar-wrap::after { content:none !important; }
.sully-chat-message-avatar-img { border-radius:50% !important; border:1px solid #dcd1ffb3 !important; box-shadow:0 0 11px #bba8f636 !important; }
.sully-bubble-ai,.sully-bubble-user {
  padding:12px 15px !important; border-radius:20px !important;
  border:1px solid #e2dbff99 !important;
  box-shadow:inset 0 1px 5px #f1eaff30,0 0 14px #b7a5e920 !important;
}
.sully-bubble-ai { background:linear-gradient(135deg,#252b3dda,#4b507aa8) !important; color:#f3efff !important; border-top-left-radius:5px !important; }
.sully-bubble-user { background:linear-gradient(125deg,#eee6ffed,#b6ade2eb) !important; color:#282641 !important; border-top-right-radius:5px !important; box-shadow:inset 0 1px 6px #fff8,0 0 16px #c4adff4d !important; }
.sully-bubble-group-last::after { content:"✦"; right:-5px; bottom:-7px; color:#fff3ff; font:21px/1 serif; text-shadow:0 0 8px #dac1ff; }
.sully-voice-bar { border-radius:26px !important; background:linear-gradient(120deg,#2e3451df,#7a79b291) !important; border:1px solid #ded4ffae !important; box-shadow:inset 0 0 12px #dad0ff29,0 0 12px #a998ff24 !important; }
.sully-voice-bar-button { width:32px !important;height:32px !important; border-radius:50% !important; background:linear-gradient(140deg,#9e99e8,#6352a5) !important; }
.sully-chat-transfer-card { border-radius:22px !important; background:linear-gradient(130deg,#434b77df,#9e94c399) !important; box-shadow:inset 0 0 18px #dacfff33,0 0 14px #b49afa2e !important; }
.sully-chat-transfer-card::before,.sully-chat-transfer-card::after { content:none !important; }
.sully-chat-transfer-header { border-bottom-style:solid; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font:500 29px/1.3 system-ui,sans-serif !important; letter-spacing:0 !important; }
.sully-chat-transfer-icon { border-radius:50% !important; }
.sully-chat-transfer-receipt,.sully-psyche-card { border-radius:18px !important; border-left-width:1px !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-background:linear-gradient(125deg,#303850df,#646b9896);
  --sully-card-radius:22px; --sully-card-border:1px solid #d5cbffaa;
  --sully-card-shadow:inset 0 0 16px #dfd4ff26,0 0 14px #baacf024;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top:1px solid #d5cbffaa !important; }
.sully-chat-inputbar {
  background:linear-gradient(120deg,#1e263bdc,#666ca98c) !important;
  border:1px solid #cfc6ff85 !important;
  border-radius:30px 30px 0 0 !important;
  box-shadow:inset 0 1px 1px #ffffff24,0 -3px 20px #c4b7ff16 !important;
}
.sully-chat-composer { padding:10px !important; gap:8px !important; align-items:flex-end !important; }
.sully-chat-input-wrap { border:1px solid #c6beed75 !important; border-radius:26px !important; background:#b0b8ef0b !important; box-shadow:inset 0 0 12px #a5b2e916 !important; }
.sully-chat-textarea { padding:10px 12px !important; line-height:24px !important; }
.sully-chat-input-wrap button { color:#c9c4ec !important; }
.sully-chat-actions-button,.sully-chat-send-button { border-radius:50% !important; width:44px !important;height:44px !important; min-width:44px;min-height:44px; }
.sully-chat-actions-button { background:#24294088 !important; border:1px solid #cfc3ff8a !important; }
.sully-chat-send-button { background:linear-gradient(135deg,#b6b0f5,#7975c6) !important; border:1px solid #efe5ffd4 !important; box-shadow:inset 0 0 9px #fff5,0 0 18px #bba3ff60 !important; }

/* 居中肖像顶栏：角色成为视觉中心，两侧保留真实操作。 */
.sully-chat-header {
  padding-top:calc(var(--safe-top,0px) + 15px) !important;
  padding-bottom:15px !important;
  border-radius:0 0 34px 34px !important;
  background:radial-gradient(ellipse at 50% 12%,#b1a2f530,transparent 64%),linear-gradient(115deg,#171c30e8,#292e4ae0) !important;
}
.sully-chat-header .sully-chat-avatar {
  width:44px !important;height:44px !important;
  border:2px solid #e7dcffbd !important;
  box-shadow:0 0 0 4px #c1b0f317,0 0 0 5px #cfc2ff40,0 0 22px #b29cf64a !important;
  margin-bottom:5px;
}
.sully-chat-header .sully-chat-name {
  font-size:18px !important;line-height:1.5 !important;
  letter-spacing:.12em !important; max-width:100%; overflow-wrap:anywhere;
}
.sully-chat-header .sully-chat-name::before { content:"✧ ";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-name::after { content:" ✧";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-status { font-size:10px !important;line-height:1.6 !important; }
.sully-chat-header .sully-chat-back,.sully-chat-header .sully-chat-trigger {
  top:12px !important;bottom:auto !important;
  width:38px;height:38px;min-width:38px;min-height:38px;
  border-color:#c6b9ef45 !important;background:#ccc1f20a !important;
}
.sully-chat-header .sully-chat-token { font-size:8px !important;padding:2px 5px !important;border-radius:9px !important; }
.sully-chat-header .sully-chat-buffs { margin-top:3px; }
.sully-chat-header .sully-chat-buffs button { padding:4px 7px !important; }
.sully-chat-header::after {
  content:"◇" !important;position:absolute;left:50%;right:auto;top:auto;bottom:-8px;
  transform:translateX(-50%);color:#e4d4ff;font:14px/1 serif;
  text-shadow:0 0 8px #c1a6ff;pointer-events:none;
}

/* 横向角色名片：右侧整幅肖像、左侧信息与逐行情绪。 */
.sully-chat-header {
  isolation:isolate; min-height:166px !important;
  padding:calc(var(--safe-top,0px) + 20px) 39% 20px 58px !important;
  border-radius:0 0 23px 23px !important;
  background:linear-gradient(100deg,#171b2ff5 0%,#303653eb 52%,#8e85bda8 100%) !important;
  box-shadow:inset 0 -1px #e0d3ff66,0 5px 22px #090d2226 !important;
}
.sully-chat-header::before,.sully-chat-header::after { content:none !important; }
.sully-chat-header .sully-chat-avatar {
  position:absolute !important; top:var(--safe-top,0px) !important;right:0 !important;
  width:46% !important;height:calc(100% - var(--safe-top,0px)) !important;
  object-fit:cover !important;object-position:50% 35% !important;
  border:0 !important;border-radius:0 0 23px 0 !important;
  margin:0 !important;box-shadow:none !important;opacity:.83;z-index:-1;
  mask-image:linear-gradient(90deg,transparent,#000 42%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 42%);
}
.sully-chat-header .sully-chat-info { position:relative;z-index:1;width:100%; }
.sully-chat-header .sully-chat-name {
  text-align:left !important;font-size:20px !important;letter-spacing:.06em !important;
  line-height:1.4 !important;margin:0 0 5px !important;
  text-shadow:0 1px 8px #11182a8c;
}
.sully-chat-header .sully-chat-name::before,.sully-chat-header .sully-chat-name::after { content:none !important; }
.sully-chat-header .sully-chat-status { justify-content:flex-start !important;gap:7px !important; }
.sully-chat-header .sully-chat-back {
  position:absolute !important;left:12px !important;right:auto !important;
  top:calc(var(--safe-top,0px) + 18px) !important;bottom:auto !important;
  margin:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;
  width:38px;height:38px;z-index:2;
}
.sully-chat-header .sully-chat-trigger {
  position:absolute !important;right:13px !important;left:auto !important;
  top:auto !important;bottom:13px !important;margin:0 !important;
  background:#242b4799 !important;border:1px solid #e0d1ff70 !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs { margin-top:10px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) {
  display:flex !important;flex-direction:column !important;align-items:stretch !important;
  gap:0 !important;white-space:normal !important;overflow:visible !important;padding:0 !important;
}
.sully-chat-header .sully-chat-buffs button {
  display:block !important;width:100% !important;max-width:100% !important;
  text-align:left !important;white-space:normal !important;overflow-wrap:anywhere;
  padding:7px 0 !important;font-size:10px !important;line-height:1.35 !important;
  font-weight:500 !important;letter-spacing:.03em;
  color:#e4ddf7 !important;background:transparent !important;
  border:0 !important;border-top:1px solid #d8c9ff33 !important;border-radius:0 !important;
  box-shadow:none !important;
}

/* 紧凑角色状态栏：两侧留空，肖像仅占右端一小片。 */
.sully-chat-header {
  width:calc(100% - 28px) !important;max-width:380px !important;
  margin:calc(var(--safe-top,0px) + 9px) auto 6px !important;
  min-height:0 !important;padding:10px 92px 10px 40px !important;
  border:1px solid #c9bcf877 !important;border-radius:8px 20px 8px 14px !important;
  background:linear-gradient(105deg,#171e32ed,#303959e6 65%,#8277b195) !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;right:0 !important;width:108px !important;height:100% !important;
  border-radius:0 19px 7px 0 !important;object-position:50% 38% !important;
  opacity:.7;mask-image:linear-gradient(90deg,transparent,#000 54%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 54%);
}
.sully-chat-header .sully-chat-name {
  font-size:15px !important;line-height:1.25 !important;margin:0 0 3px !important;
  letter-spacing:.04em !important;
}
.sully-chat-header .sully-chat-status { font-size:9px !important;line-height:1.2 !important;gap:5px !important; }
.sully-chat-header .sully-chat-back {
  top:8px !important;left:4px !important;width:32px !important;height:32px !important;
  min-width:32px !important;min-height:32px !important;padding:6px !important;
}
.sully-chat-header .sully-chat-trigger {
  right:7px !important;bottom:7px !important;width:28px !important;height:28px !important;
  min-width:28px !important;min-height:28px !important;padding:5px !important;
  border-radius:5px 10px 5px 10px !important;
}
.sully-chat-header .sully-chat-buffs { margin-top:4px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) { flex-direction:row !important;flex-wrap:wrap !important;gap:3px 8px !important; }
.sully-chat-header .sully-chat-buffs button {
  width:auto !important;max-width:100% !important;padding:2px 0 2px 5px !important;
  font-size:8px !important;line-height:1.2 !important;border-top:0 !important;
  border-left:2px solid #c3b0fa80 !important;
}
.sully-chat-header::after {
  content:"" !important;position:absolute;left:40px;right:92px;bottom:-1px;top:auto;
  width:auto;height:2px;transform:none;background:linear-gradient(90deg,#cfbfff,transparent);
  border:0;box-shadow:0 0 6px #bd9eff55;pointer-events:none;
}
/* ACID GOTHIC LACE */
/* Scallop2 adaptation. Scallop2 — CC0 / Public Domain. Source: https://freesvg.org/scallop2 ; supplied SVG preserved in scallop2-source.svg. */
.sully-chat-inputbar {
  margin-top:20px !important;border-radius:0 !important;
  border-top:1px solid #cbb7ec80 !important;
  background:linear-gradient(120deg,#191728f5,#35334ded) !important;
}
.sully-chat-inputbar::before {
  content:"" !important;position:absolute;left:0;right:0;top:-20px;height:20px;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%23e9e0f2%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x;
  pointer-events:none;transform:scaleY(-1);filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-input-wrap {border-color:#bda5db80 !important;background:#c1b0e00b !important;}
.sully-chat-header {
  width:100% !important;max-width:none !important;
  margin:0 !important;
  margin-bottom:24px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 10px) !important;
  border:0 !important;border-bottom:1px solid #c9bcf877 !important;
  border-radius:0 !important;overflow:visible !important;
  box-shadow:inset 0 -1px #e0d3ff33 !important;
}
.sully-chat-header .sully-chat-avatar {
  top:10px !important;right:44px !important;width:68px !important;height:58px !important;
  border-radius:8px !important;opacity:1 !important;z-index:0;
  mask-image:none !important;-webkit-mask-image:none !important;
  clip-path:polygon(14% 0,100% 0,86% 100%,0 100%);
  object-position:50% 30% !important;
}
.sully-chat-header {padding-right:122px !important;background:linear-gradient(105deg,#171e32f5,#333950ec 65%,#79729fbd) !important;}
.sully-chat-header::before {
  content:"" !important;position:absolute;top:8px;right:43px;left:auto;
  width:66px;height:62px;padding:0;border:1px solid #d9c5ff9c;border-radius:8px;
  transform:skewX(-9deg);background:#d3c2ff12;box-shadow:0 0 12px #c9b0ff24;
  pointer-events:none;
}
.sully-chat-header .sully-chat-trigger {
  top:25px !important;bottom:auto !important;right:7px !important;
  border-radius:8px !important;background:#cbb5ff12 !important;
}
.sully-chat-header .sully-chat-back {top:calc(var(--chrome-top,var(--safe-top,0px)) + 8px) !important;}
.sully-chat-header::after {
  content:"" !important;position:absolute;
  left:0 !important;right:0 !important;top:auto !important;bottom:-20px !important;
  width:auto !important;height:20px !important;
  transform:none !important;border:0 !important;box-shadow:none !important;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%23e9e0f2%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x !important;
  pointer-events:none;filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-send-button {
  position:relative;border-radius:12px !important;
  background:linear-gradient(145deg,#e7dcfc,#b7a5d9) !important;
  border:1px solid #f2e8ffcc !important;color:#30283f !important;
  box-shadow:inset 0 1px #fff9,0 3px 8px #0f0d292e !important;
}
.sully-chat-send-button[aria-label="发送文字"] svg {visibility:hidden;}
.sully-chat-send-button[aria-label="发送文字"]::before {
  content:"";position:absolute;inset:10px;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23765b8d' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 18L18 6M7 6h11v11'/%3E%3C/svg%3E") center/24px 24px no-repeat;
}

/* Compact celestial chrome: flush panel, arched portrait, silver edge light. */
.sully-chat-header {
  padding:12px 116px 12px 40px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:linear-gradient(110deg,#171b30,#1c2036 70%,#34324d) !important;
  border-top:1px solid #b9abd34d !important;
  border-bottom:1px solid #b9abd363 !important;
  box-shadow:inset 0 1px 0 #e4d9ff0d !important;
}
.sully-chat-header .sully-chat-avatar {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 9px) !important;right:43px !important;
  width:54px !important;height:60px !important;
  border-radius:50% 50% 44% 44% !important;clip-path:none !important;
  border:1px solid #c8b5df9c !important;
  box-shadow:0 0 10px #cbb3ed1f !important;object-position:50% 35% !important;
}
.sully-chat-header::before {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 5px) !important;right:39px !important;
  width:62px !important;height:68px !important;box-sizing:border-box;
  border:1px solid #b8a2d363 !important;border-radius:50% 50% 44% 44% !important;
  transform:none !important;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 26px) !important;
  border-radius:50% !important;background:transparent !important;
  border:1px solid #b8a2d34d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-back {border:0 !important;background:none !important;box-shadow:none !important;}
.sully-chat-header .sully-chat-name {font-size:16px !important;letter-spacing:.08em !important;}
.sully-chat-inputbar {background:#1c2036 !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel {border-top:0 !important;}
.sully-chat-transfer-card {
  width:218px !important;max-width:100% !important;padding:12px !important;
  border-radius:16px !important;background:linear-gradient(125deg,#252a44,#39344f) !important;
  border:1px solid #bda5da80 !important;box-shadow:inset 0 1px #e8d7ff17,0 0 8px #c5a5ed17 !important;
}
.sully-chat-transfer-header {padding-bottom:6px !important;margin-bottom:6px !important;gap:8px !important;}
.sully-chat-transfer-card .sully-chat-transfer-icon {padding:4px !important;width:28px !important;height:28px !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount {font-size:24px !important;line-height:1.2 !important;margin:8px 0 6px !important;}
.sully-chat-transfer-note {font-size:11px !important;padding:0 !important;margin:0 0 7px !important;}

/* Integrated character portrait: compact edge-to-edge nameplate. */
.sully-chat-header {
  padding:12px 112px 11px 42px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:#1c2036 !important;border-top:0 !important;
  border-bottom:1px solid #bca8dd4d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;bottom:0 !important;right:0 !important;
  width:38% !important;height:100% !important;
  border:0 !important;border-radius:0 !important;box-shadow:none !important;
  object-fit:cover !important;object-position:50% 38% !important;
  opacity:.58 !important;clip-path:none !important;
  mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
  -webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
}
.sully-chat-header::before {
  content:"✦" !important;top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  right:111px !important;width:14px !important;height:14px !important;
  border:0 !important;border-radius:0 !important;transform:none !important;
  color:#d5c3edb3;font:14px/1 serif;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-name {
  font-family:"Noto Serif SC","Songti SC","SimSun",serif !important;
  font-size:18px !important;font-weight:600 !important;letter-spacing:.1em !important;
  line-height:1.3 !important;margin-bottom:3px !important;
}
.sully-chat-header .sully-chat-status {color:#c0b6d4 !important;gap:7px !important;}
.sully-chat-header .sully-chat-back {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 13px) !important;left:6px !important;
  color:#d4c6e6 !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(50% + var(--chrome-top,var(--safe-top,0px)) / 2) !important;right:8px !important;bottom:auto !important;
  transform:translateY(-50%) !important;width:36px !important;height:36px !important;
  display:flex !important;align-items:center !important;justify-content:center !important;padding:8px !important;
  background:#1c2036c9 !important;border:1px solid #c3aed866 !important;
  border-radius:50% !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs {margin-top:6px !important;}
.sully-chat-header .sully-chat-buffs button {font-size:9px !important;line-height:1.4 !important;}

/* Preserve component geometry: the theme edge must not add an outer box. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-border:0 solid transparent;
  --sully-card-shadow:inset 0 0 0 1px #d5cbff80,inset 0 0 16px #dfd4ff26,0 0 10px #baacf01a;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface {
  border:0 !important;padding:0 !important;
}

/* Unframed send glyph and one-line character identity / token count. */
.sully-chat-send-button {
  border:0 !important;background:transparent !important;box-shadow:none !important;
  border-radius:0 !important;color:#d9cbed !important;
}
.sully-chat-send-button:hover {box-shadow:none !important;}
.sully-chat-header .sully-chat-buffs button {
  color:#d3c5e7 !important;
  filter:grayscale(1) sepia(.3) hue-rotate(205deg) saturate(.7);
}
.sully-chat-header .sully-chat-info {
  display:grid !important;grid-template-columns:minmax(0,max-content) auto;justify-content:start;
  align-items:center !important;column-gap:10px;row-gap:0;
}
.sully-chat-header .sully-chat-info > .sully-chat-name {
  grid-column:1;grid-row:1;margin:0 !important;
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
.sully-chat-header .sully-chat-info > .sully-chat-status {
  grid-column:2;grid-row:1;gap:4px !important;justify-self:start;
}
.sully-chat-header .sully-chat-status > .sully-chat-online-status {display:none !important;}
.sully-chat-header .sully-chat-token {
  border:0 !important;border-left:1px solid #b7a3cc66 !important;
  border-radius:0 !important;background:none !important;box-shadow:none !important;
  padding:0 0 0 9px !important;font-size:11px !important;line-height:17px !important;
  letter-spacing:.04em;color:#bbaece !important;font-variant-numeric:tabular-nums;
}
.sully-chat-header .sully-chat-info > :not(.sully-chat-name):not(.sully-chat-status) {
  grid-column:1/-1;
}
.sully-chat-header .sully-chat-buffs {margin-top:5px !important;}

/* Compact collaboration attachment and bare utility icons. */
.sully-chat-card[data-card-kind="collaboration_file"] {--sully-card-radius:14px;}
.sully-chat-actions-button,
.sully-chat-header .sully-chat-trigger {
  background:transparent !important;border:0 !important;box-shadow:none !important;
}
.sully-chat-actions-button:hover,
.sully-chat-header .sully-chat-trigger:hover {background:transparent !important;box-shadow:none !important;}
.sully-collaboration-file {
  width:236px !important;max-width:100% !important;
  border-radius:14px !important;box-shadow:none !important;
}
.sully-collaboration-file > span:first-child {padding:10px !important;gap:8px !important;}
.sully-collaboration-file-icon {width:30px !important;height:36px !important;border-radius:8px !important;}
.sully-collaboration-file-icon > svg {width:20px !important;height:20px !important;}
.sully-collaboration-file-name {font-size:12px !important;line-height:1.35 !important;font-weight:500 !important;}
.sully-collaboration-file-detail {font-size:10px !important;margin-top:4px !important;}
.sully-collaboration-file-action {width:24px !important;height:28px !important;border:0 !important;background:none !important;}
.sully-collaboration-file > span:last-child {padding:5px 10px !important;font-size:9px !important;letter-spacing:.04em !important;}
.sully-psyche-status {color:#fff !important;opacity:1 !important;}
.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#f0edff !important;}
.sully-chat-header .sully-chat-extra-action {color:#f0edff !important;background:#dbceff14 !important;border-color:#d8cbff40 !important;}
.sully-chat-switch-item {background:#303249 !important;border-color:transparent !important;box-shadow:none !important;}
.sully-chat-switch-item[data-active="true"] {background:#3b3c56 !important;border-color:#bca8dd66 !important;}
.sully-chat-switch-name {color:#eee5f7 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#b9adc9 !important;}
/* Keep the original icon tile / caption layout, with no rectangular button slab. */
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {
  background:#d3c3ff12 !important;border-color:#d3c3ff26 !important;box-shadow:none !important;
}
/* HTML and custom-art event cards own their presentation; do not frame them with the theme shell. */
.sully-chat-card:is([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"]) .sully-chat-card-surface {
  background:transparent !important;border:0 !important;box-shadow:none !important;overflow:visible !important;
}

/* 星轨 · 雾紫：同版式的浅色配色 */
.sully-chat-root {
 color:#443653 !important;background-color:#eee8f6 !important;
 background-image:radial-gradient(ellipse at 5% 75%,#cfbfed88,transparent 55%),radial-gradient(ellipse at 96% 20%,#fffaffcc,transparent 52%),radial-gradient(circle at 30% 20%,#ffffffcc 0 1px,transparent 1.5px),linear-gradient(155deg,#f2edf8,#ded5ee) !important;
 background-size:auto,auto,113px 157px,auto !important;
}
.sully-chat-header {background:#e8e0f2 !important;border-bottom-color:#9c82b64d !important;}
.sully-chat-header .sully-chat-name {color:#40304f !important;}
.sully-chat-header .sully-chat-avatar {opacity:.36 !important;}
.sully-chat-header::before {color:#8e72a9 !important;}
.sully-chat-header .sully-chat-token {color:#826b97 !important;border-left-color:#ad98bd80 !important;}
.sully-chat-header .sully-chat-buffs button {color:#685277 !important;border-color:#ad98bd80 !important;}
.sully-chat-root .sully-chat-back,.sully-chat-root .sully-chat-trigger,.sully-chat-root .sully-chat-actions-button,.sully-chat-root .sully-chat-send-button {color:#6a5182 !important;}
.sully-chat-header .sully-chat-status,.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#6a5182 !important;}
.sully-chat-header .sully-chat-extra-action {color:#6a5182 !important;background:#faf7fd88 !important;border-color:#bca8d180 !important;}
.sully-chat-message,.sully-chat-message-sender {color:#81708f !important;}
.sully-bubble-ai,.sully-bubble-user {color:#493958 !important;border-color:#ffffffc9 !important;box-shadow:inset 0 1px #fff,0 3px 12px #9074ad16 !important;}
.sully-bubble-ai {background:linear-gradient(135deg,#fffcffed,#eee6f7ed) !important;}
.sully-bubble-user {background:linear-gradient(135deg,#e6d6f8,#d5c1ed) !important;}
.sully-chat-message-avatar-img {border-color:#fffbff !important;box-shadow:0 0 10px #9275ac24 !important;}
/* Match the specificity of the inherited dark shell. Decorative cards paint their own surfaces. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]):not(:where([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) {
  --sully-card-background: linear-gradient(125deg, #fbf7ff, #e5d9f1);
  --sully-card-color: #493958;
  --sully-card-shadow: inset 0 0 0 1px #fff9, 0 3px 12px #9275ac1a;
}
.sully-chat-card[data-card-kind="friend_feed_card"] :is(.friend-feed-note summary > small, .friend-feed-note-detail p > span),
.sully-chat-card[data-card-kind="friend_feed_share_card"] :is(.ff-share-card-copy > small, .ff-share-card-copy > span, .ff-share-card-expanded small, .ff-share-card-expanded h4) {
  opacity: .9;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {color:#584367 !important;border-color:#a991c03b !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {background-color:#ffffff !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {background-color:#c9b1bd !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) {color:#493958 !important;}
.sully-chat-transfer-card,.sully-chat-transfer-receipt {color:#493958 !important;background:linear-gradient(125deg,#eee4f9,#d9c9ed) !important;border-color:#aa92c480 !important;box-shadow:inset 0 1px #fff9 !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount,.sully-chat-transfer-brand,.sully-chat-transfer-icon,.sully-chat-transfer-note,.sully-chat-transfer-recipient,.sully-chat-transfer-status {color:#584367 !important;}
.sully-chat-transfer-status {background:#ffffff4d !important;border-color:#b6a1c780 !important;}
.sully-chat-transfer-header {border-bottom-color:#a38db93b !important;}
.sully-chat-transfer-card[data-status="returned"],.sully-chat-transfer-receipt[data-status="returned"] {background:linear-gradient(135deg,#e9e3ee,#d8d0e1) !important;}
.sully-chat-transfer-dialog {background:#f5effa !important;color:#493958 !important;border-color:#b9a3cc !important;}
.sully-chat-transfer-dialog button {background:#e2d5ef !important;color:#493958 !important;}
.sully-voice-bar {color:#584367 !important;background:linear-gradient(110deg,#f8f2ff,#e4d8f2) !important;border-color:#fff9 !important;box-shadow:inset 0 1px #fff !important;}
.sully-voice-bar-button {color:#fff !important;background:linear-gradient(140deg,#b39bcf,#967aaf) !important;box-shadow:none !important;}
.sully-voice-bar-wave-segment {background:#9478af !important;}
.sully-voice-bar-toggle,.sully-voice-bar-transcript {color:#604c73 !important;background:#e8ddf4 !important;}
.sully-psyche-card {background:linear-gradient(125deg,#f5effbed,#e6daf2ed) !important;color:#493958 !important;border-color:#bca6cf80 !important;box-shadow:inset 3px 0 #b49bcf60 !important;}
.sully-psyche-title,.sully-psyche-subtitle,.sully-psyche-preview,.sully-psyche-body,.sully-psyche-status {color:#68527a !important;}
.sully-chat-system,.sully-chat-interaction {color:#726080 !important;background:#f3ecf8b8 !important;border-color:#b9a3cd40 !important;}
.sully-schedule-change {background:#f3ecf9 !important;color:#493958 !important;border-color:#b9a3cd80 !important;}
.sully-schedule-change-kicker,.sully-schedule-change-count,.sully-schedule-change-time,.sully-schedule-change-after {color:#584367 !important;}
.sully-schedule-change-row {background:#e5d8f0 !important;border-color:#c7b3da !important;}
.sully-schedule-change-before {color:#97879f !important;}
.sully-chat-inputbar {background:#e8e0f2 !important;color:#584367 !important;border-color:#bba3cf66 !important;}
.sully-chat-input-wrap {background:#faf7fd88 !important;border-color:#bca8d180 !important;box-shadow:inset 0 1px #fff9 !important;}
.sully-chat-textarea {color:#493958 !important;caret-color:#8e6baa !important;}
.sully-chat-textarea::placeholder {color:#94839f !important;}
.sully-chat-composer button {color:#786089 !important;}
.sully-chat-root .sully-voice-bar-placeholder button {color:#8d6eaa !important;}
.sully-schedule-change {box-shadow:inset 3px 0 #b49bcd70,0 6px 18px #8e71a31c !important;}
.sully-schedule-change-arrow {color:#8a719f !important;}
.sully-chat-header::after,.sully-chat-inputbar::before {filter:drop-shadow(0 1px 1px #c9bcdf) !important;}
.sully-chat-panel,.sully-chat-emoji-suggestions,.sully-chat-auto-reply {background:#e8e0f2 !important;color:#584367 !important;border-color:#9c82b64d !important;}
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) {color:#786089 !important;background:#faf7fd88 !important;border-color:#bca8d166 !important;}
.sully-chat-panel .sully-chat-bubble-search {color:#493958 !important;background:#faf7fdc8 !important;border-color:#bca8d180 !important;}
.sully-chat-panel .sully-chat-bubble-search::placeholder {color:#94839f !important;}
.sully-chat-panel .sully-chat-bubble-pill {background:#faf7fd88 !important;border-color:#bca8d166 !important;color:#584367 !important;}
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) {color:inherit !important;background:transparent !important;border-color:transparent !important;}
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"],.sully-chat-panel .sully-chat-bubble-chip[data-active="true"] {background:#8c6fb0 !important;border-color:#745898 !important;color:#ffffff !important;}
.sully-chat-panel .sully-chat-bubble-danger {background:#dc2626 !important;color:#ffffff !important;border-color:#f87171 !important;}
.sully-chat-panel .sully-chat-page-dot {background:#bca8d180 !important;border:0 !important;padding:0 !important;}
.sully-chat-panel .sully-chat-page-dot[data-active="true"] {background:#6a5182 !important;}
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {background:#faf7fd88 !important;border-color:#bca8d140 !important;}
.sully-chat-switch-item {background:#eee7f5 !important;border-color:transparent !important;}
.sully-chat-switch-item[data-active="true"] {background:#faf5ff !important;border-color:#b49bcf99 !important;}
.sully-chat-switch-name {color:#584367 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#8b759d !important;}
`},jn={format:Cn,version:vn,name:wn,parts:kn},En=`/* 银晕原稿为 941 × 1670。单位随聊天舞台缩放，预览、分屏和全屏共用同一比例。 */
.sully-chat-root, .sully-chat-transfer-compose {
    --halo-serif: "Times New Roman", "Noto Serif SC", "Songti SC", "SimSun", "STSong", serif;
    --halo-ink: #191f31;
    --halo-muted: #505368;
    font-family: var(--halo-serif);
}
.sully-chat-root {
    container-type: size;
    isolation: isolate;
    --halo-scale: 1.2;
    --halo-u: calc(min(100cqw / 941, .65px) * var(--halo-scale));
    --halo-v: clamp(.24px, calc(100cqh / 1670), .68px);
    --halo-message-gap: clamp(8px,calc(22 * var(--halo-v)),14px);
    --sully-chat-day-divider-display: grid;
    color: var(--halo-ink);
    background: radial-gradient(ellipse 17% 6% at 52% .6%,#999bb529,transparent),
        radial-gradient(ellipse 33% 3.4% at 48% 33.4%,#a3a2bd2a,transparent),
        radial-gradient(ellipse 35% 4% at 45% 85.5%,#9392ae29,transparent),
        radial-gradient(ellipse 19% 9% at 20% 90.1%,#fff6,transparent),
        radial-gradient(ellipse 14% 8% at 82% 1%,#a8a8c02c,transparent),
        var(--halo-orbits) center / 100% 100% no-repeat,
        radial-gradient(ellipse 24% 10% at 64% -1%,#c3c4d6bf,transparent),
        radial-gradient(ellipse 28% 17% at 98% 2%,#bcbdd1,transparent),
        radial-gradient(ellipse 42% 12% at 31% -3%,#d0cfdf 7%,transparent),
        radial-gradient(ellipse 22% 15% at 98% 83%,#d7d6e6,transparent),
        radial-gradient(ellipse 35% 9% at 18% 84%,#dddce9,transparent),
        radial-gradient(ellipse 40% 13% at 61% 69%,#e3e2ee,transparent),
        radial-gradient(ellipse 33% 12% at 96% 21%,#dddcea,transparent),
        linear-gradient(130deg,#e5e3ee,#efedf5 27%,#eae9f2 56%,#efedf5 80%,#eae9f2) !important;
}

/* 顶栏沿用系统状态区、会话切换、用量和闪电按钮。 */
.sully-chat-root .sully-chat-header {
    min-height: max(calc(228 * var(--halo-v)), calc(var(--safe-top, 0px) + 54px)) !important;
    padding: max(var(--safe-top, 0px), calc(55 * var(--halo-v))) 3.65% calc(26 * var(--halo-v));
    padding-top: max(var(--safe-top, 0px), calc(55 * var(--halo-v))) !important;
    background: transparent !important;
    border: 0; box-shadow: none; backdrop-filter: none;
}
.sully-chat-root .sully-chat-header :is(.sully-chat-back,.sully-chat-trigger,.sully-chat-extra-action) {
    display: grid; place-items: center; flex: none; padding: 0; margin: 0;
    width: 7.4cqw; min-height: 32px; background: none; color: #383b4d; box-shadow: none;
}
.sully-chat-root .sully-chat-header :is(.sully-chat-back,.sully-chat-trigger) svg { width: calc(31 * var(--halo-u)); }
.sully-chat-root .sully-chat-back svg { height: calc(42 * var(--halo-v)); }
.sully-chat-root .sully-chat-back svg { background: var(--halo-back) center / contain no-repeat; }
.sully-chat-root .sully-chat-trigger[data-icon="lightning"] svg { height: calc(49 * var(--halo-v)); background: var(--halo-lightning) center / contain no-repeat; }
.sully-chat-root :is(.sully-chat-back,.sully-chat-trigger[data-icon="lightning"]) svg > * { opacity: 0; }
.sully-chat-root .sully-chat-header :is(.sully-chat-header-row,.sully-chat-identity) { gap: 0; }
.sully-chat-root .sully-chat-identity { position: relative; }
.sully-chat-root .sully-chat-identity::after {
    content: "···"; margin-inline: auto 2cqw; color: var(--halo-ink);
    font: bold calc(33 * var(--halo-u))/1 var(--halo-serif);
}
.sully-chat-root .sully-chat-header-row:has(.sully-chat-extra-action) .sully-chat-identity::after { content: none; }
.sully-chat-root :is(.sully-chat-avatar,.sully-chat-message-avatar-img) {
    border-radius: 50%; border: 1px solid #ffffffe6; box-shadow: 0 0 5px 1px #ffffffb3; object-fit: cover;
}
.sully-chat-root .sully-chat-avatar { width: 10cqw; height: 10cqw; flex: none; margin-inline: .7cqw 2.4cqw; }
.sully-chat-root .sully-chat-name { font: 460 calc(32 * var(--halo-u))/1.25 var(--halo-serif); letter-spacing: .125em; overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-status { gap: calc(10 * var(--halo-u)); }
.sully-chat-root .sully-chat-status :is(.sully-chat-online-status,.sully-chat-custom-status) {
    color: var(--halo-ink); background: transparent; border: 0;
    font: calc(17 * var(--halo-u))/1.25 var(--halo-serif); letter-spacing: .17em;
}
.sully-chat-root .sully-chat-online-status > span:empty { width: 3px; height: 3px; background: #55586a; }
.sully-chat-root .sully-chat-token {
    border: 0; background: var(--halo-pulse) center / contain no-repeat;
    width: calc(98 * var(--halo-u)); min-height: 16px; font-size: 0; padding: 0;
}
.sully-chat-root .sully-chat-buffs :is(button,[aria-hidden] span) {
    background: linear-gradient(#eeedf440,#e9e8f150) !important; border: 1px solid #cdcadb !important;
    color: var(--halo-ink) !important; border-radius: 99px; padding: 1px calc(9 * var(--halo-u));
    font: 550 calc(17 * var(--halo-u))/1.15 var(--halo-serif); letter-spacing: .11em;
}

.sully-chat-root .sully-chat-messages {
    --halo-v: calc(clamp(.24px, 100cqh / 1670, .68px) * var(--halo-scale));
    margin: 0; padding: var(--halo-message-gap) 0 max(16px,calc(36 * var(--halo-v)));
    border: 0; scrollbar-width: none;
}
.sully-chat-root .sully-chat-day-divider {
    position: relative; place-items: center; height: calc(79 * var(--halo-v)); margin-bottom: calc(25 * var(--halo-v));
    padding-top: calc(12 * var(--halo-v)); color: var(--halo-ink);
    font: calc(19 * var(--halo-u))/1.2 var(--halo-serif); letter-spacing: .22em;
}
.sully-chat-root .sully-chat-day-divider time { border-inline: 1px solid #b7b6cb; padding-inline: calc(23 * var(--halo-u)); }
.sully-chat-root .sully-chat-day-divider::before {
    content: ""; position: absolute; left: 5.9%; top: calc(55 * var(--halo-v)); width: calc(15 * var(--halo-u)); aspect-ratio: 1;
    transform: translate(-50%,-50%); border-radius: 50%; border: 1px solid #f7f6fb; box-shadow: 0 0 0 .5px #555a71; background: #5e6278;
}
.sully-chat-root .sully-chat-message:not(.sully-chat-message-module,[data-selecting]) {
    padding-inline: 0; align-items: flex-start;
    min-height: max(calc(90 * var(--halo-v)),calc(7.86cqw + 14px)) !important;
    margin-bottom: var(--halo-message-gap);
}
.sully-chat-root .sully-chat-message-ai:not(.sully-chat-message-module,[data-selecting])::before {
    content: ""; position: absolute; left: 5.90%; top: calc(24 * var(--halo-v));
    width: calc(7 * var(--halo-u)); aspect-ratio: 1; transform: translateX(-50%) rotate(45deg);
    border: max(.55px,calc(1.2 * var(--halo-u))) solid #53566a; background: #faf9ff; pointer-events: none;
}
.sully-chat-root .sully-chat-message-group-first:not(.sully-chat-message-group-last,[data-selecting]):has(.sully-bubble-ai) {
    min-height: max(calc(74 * var(--halo-v)),calc(7.01cqw + 10px)) !important;
}
.sully-chat-root .sully-chat-message-group-last:not(.sully-chat-message-group-first,[data-selecting]):has(.sully-bubble-ai) {
    margin-bottom: calc(40 * var(--halo-v));
}
.sully-chat-root .sully-chat-message-user:not([data-selecting]):has(.sully-bubble-user) {
    min-height: max(calc(78 * var(--halo-v)),calc(74 * var(--halo-u) + 14px)) !important;
}
.sully-chat-root .sully-chat-message-ai:not([data-selecting]) > .sully-chat-message-avatar-slot { left: 8.61%; }
.sully-chat-root .sully-chat-message-user:not([data-selecting]) > .sully-chat-message-avatar-slot { right: 5.59%; }
.sully-chat-root .sully-chat-message-avatar-slot .sully-chat-avatar-wrap { width: calc(66 * var(--halo-u)); height: calc(66 * var(--halo-u)); }
.sully-chat-root .sully-chat-message-user .sully-chat-message-avatar-slot .sully-chat-avatar-wrap { width: calc(74 * var(--halo-u)); height: calc(74 * var(--halo-u)); }
.sully-chat-root .sully-chat-avatar-timestamp { color: #282d42; font: calc(16 * var(--halo-u))/1.2 var(--halo-serif); letter-spacing: .105em; }
.sully-chat-root .sully-chat-message-content { overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-message-ai:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap) { margin-left: calc(8.61% + 82 * var(--halo-u)); max-width: 74%; }
.sully-chat-root .sully-chat-message-user:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap) { margin-right: calc(5.59% + 90 * var(--halo-u)); max-width: 74%; }
.sully-chat-root .sully-chat-message:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap):has(.sully-bubble-ai,.sully-bubble-user) {
    max-width: calc(100% / 3 * 2);
}
.sully-chat-root .sully-chat-message-content > div > div { min-width: 0; max-width: 100%; }

/* 原稿为短句、连续消息、独立消息及语音各画了一张不同切角的纸面。 */
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user,.sully-voice-bar) {
    border-width: 0 !important; border-radius: 0 !important; box-shadow: none !important;
}
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user) {
    display: flex; flex-direction: column; justify-content: center;
    width: fit-content; max-width: 100%; box-sizing: border-box; background: none !important;
    /* 底图直接画在气泡上，伪元素留给尾巴开关。九宫格只拉伸切角之间的纸面。 */
    border-style: solid;
    border-image: var(--halo-face) var(--halo-bubble-slice) fill / var(--halo-bubble-edge) / 0 stretch;
    padding: .62em 1.2em;
    font: 460 max(12px,calc(26 * var(--halo-u)))/1.54 var(--halo-serif); letter-spacing: .055em;
}
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user) > .select-text { font-size: inherit; line-height: inherit; }
.sully-chat-root .sully-bubble-ai {
    --halo-face: var(--halo-paper); --halo-bubble-slice: 26% 8%; --halo-bubble-edge: .73em .76em;
    color: var(--halo-ink);
    filter: drop-shadow(0 calc(9 * var(--halo-v)) calc(11 * var(--halo-u)) #66637e20);
}
.sully-chat-root .sully-chat-message-ai:not(.sully-chat-message-group-first) .sully-bubble-ai {
    --halo-face: var(--halo-long); --halo-bubble-slice: 44% 4% 18%; --halo-bubble-edge: 1.7em .88em .8em;
}
.sully-chat-root .sully-chat-message-group-first.sully-chat-message-group-last .sully-bubble-ai {
    --halo-face: var(--halo-plain); --halo-bubble-slice: 45% 11% 26%; --halo-bubble-edge: 1.2em .92em .73em;
}
.sully-chat-root .sully-bubble-user {
    --halo-face: var(--halo-night); --halo-bubble-slice: 32% 10%; --halo-bubble-edge: .96em 1.1em;
    min-width: min(4.5em,100%);
    color: #f8f7fc; font-weight: 400; letter-spacing: .085em;
    align-items: flex-end; filter: drop-shadow(0 calc(8 * var(--halo-v)) calc(12 * var(--halo-u)) #65637e29);
}
.sully-chat-root .sully-voice-bar {
    --halo-face: var(--halo-voice); width: min(46.76cqw,100%); min-width: min(46.76cqw,100%);
    background: var(--halo-face) center / 100% 100% no-repeat !important;
    min-height: calc(74 * var(--halo-v)); padding: calc(6 * var(--halo-v)) calc(22 * var(--halo-u));
    color: #33394e; gap: calc(20 * var(--halo-u));
    filter: drop-shadow(0 calc(7 * var(--halo-v)) calc(9 * var(--halo-u)) #69698415);
}
.sully-chat-root .sully-voice-bar-shell { width: 46.76cqw; max-width: 100%; }
.sully-chat-root .sully-voice-bar-button { width: calc(45 * var(--halo-u)); height: calc(45 * var(--halo-u)); color: #373c50 !important; background: #e6e5ee !important; }
.sully-chat-root .sully-voice-bar-button svg { fill: currentColor; }
.sully-chat-root .sully-voice-bar-wave { justify-content: space-between; gap: 1px; }
.sully-chat-root .sully-voice-bar-wave-segment { width: calc(2.5 * var(--halo-u)); background: #575b72 !important; }
.sully-chat-root .sully-voice-bar-toggle { color: #33394e !important; background: none !important; font: calc(20 * var(--halo-u))/1 var(--halo-serif); }
.sully-chat-root .sully-voice-bar-transcript { color: #43475e !important; background: #f2f1f7 !important; }

.sully-chat-root .sully-chat-psyche-row { justify-content: flex-start; padding-inline: 14.45% 0; margin-bottom: var(--halo-message-gap); }
.sully-chat-root .sully-chat-psyche-row > div { width: 71.94cqw; max-width: 100%; }
.sully-chat-root .sully-psyche-card {
    min-height: calc(155 * var(--halo-v)); padding: calc(23 * var(--halo-v)) calc(30 * var(--halo-u)) calc(28 * var(--halo-v));
    background: var(--halo-psyche) center / 100% 100% no-repeat !important;
    border: 0 !important; border-radius: 0 !important; box-shadow: none !important; color: #f7f5fa;
    filter: drop-shadow(0 calc(14 * var(--halo-v)) calc(21 * var(--halo-u)) #48496340);
}
.sully-chat-root .sully-psyche-card:has(.sully-psyche-body) { min-height: calc(302 * var(--halo-v)); }
.sully-chat-root .sully-psyche-card > div:has(> .sully-psyche-title) {
    padding-left: calc(24 * var(--halo-u)); gap: calc(34 * var(--halo-u)); min-height: calc(44 * var(--halo-v));
}
.sully-chat-root .sully-psyche-card :is(.sully-psyche-title,.sully-psyche-subtitle,.sully-psyche-status,button) {
    color: #efedf6 !important; font-family: var(--halo-serif) !important; text-shadow: none !important;
}
.sully-chat-root .sully-psyche-title { font-size: calc(28 * var(--halo-u)); letter-spacing: .19em; }
.sully-chat-root .sully-psyche-subtitle { font-size: calc(16 * var(--halo-u)); letter-spacing: .58em; }
.sully-chat-root .sully-psyche-status { font-size: calc(18 * var(--halo-u)); letter-spacing: .12em; }
.sully-chat-root .sully-psyche-card :is(.sully-psyche-preview,.sully-psyche-body) {
    margin: calc(48 * var(--halo-v)) calc(35 * var(--halo-u)) 0; padding: 0; border: 0;
    color: #faf7fc !important; font: italic calc(24 * var(--halo-u))/1.55 var(--halo-serif) !important;
    letter-spacing: .045em; text-shadow: none !important; mask-image: none !important;
}
.sully-chat-root .sully-psyche-translation-tools { color: #ece7f3 !important; }

.sully-chat-root .sully-chat-transfer-card {
    width: calc(48.57cqw * var(--halo-scale)); max-width: 100%; min-height: calc(110 * var(--halo-v));
    padding: calc(18 * var(--halo-v)) 8% calc(13 * var(--halo-v)) 27.6%;
    background: var(--halo-pay) center / 100% 100% no-repeat !important;
    border-radius: 0; color: #faf8fc; box-shadow: none;
    filter: drop-shadow(0 calc(18 * var(--halo-v)) calc(22 * var(--halo-u)) #52536b39);
}
.sully-chat-root .sully-chat-transfer-watermark { display: none; }
.sully-chat-root .sully-chat-transfer-header { margin: 0; }
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-icon {
    position: absolute; left: 7.9%; top: 20.6%; width: 14.3%; height: 56.5%; display: grid; place-items: center; padding: 0;
    background: #e9e8f012; border: 1px solid #d1cedb94; border-radius: 2px; box-shadow: inset 0 0 0 2px #a4a6b41f;
}
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-icon svg { width: 52%; height: 52%; }
.sully-chat-root .sully-chat-transfer-brand { color: #eeecf4; font: calc(19 * var(--halo-u))/1.15 Garamond,var(--halo-serif); letter-spacing: .2em; }
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-amount { margin: 0; color: #fcfafd; font: calc(39 * var(--halo-u))/1.15 Garamond,var(--halo-serif); letter-spacing: .055em; overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-transfer-card[data-status="pending"]::after {
    content: "↗"; position: absolute; right: 8%; top: 15%; display: grid; place-items: center;
    width: calc(27 * var(--halo-u)); aspect-ratio: 1; border: 1px solid #d8d8e3; border-radius: 50%;
    color: #e4e3ed; font: calc(16 * var(--halo-u))/1 var(--halo-serif); pointer-events: none;
}
.sully-chat-root .sully-chat-transfer-card :is(.sully-chat-transfer-note,.sully-chat-transfer-recipient,.sully-chat-transfer-status) { color: #eeedf5; font-size: max(8px,calc(16 * var(--halo-u))); }
.sully-chat-root .sully-chat-transfer-status { backdrop-filter: none; }
.sully-chat-root .sully-chat-transfer-receipt { border: 0; background: #f3f2f5; box-shadow: none; }
.sully-chat-root .sully-chat-transfer-receipt .sully-chat-transfer-icon { background: #e6e4e9; color: #66636e; }
.sully-chat-root .sully-chat-transfer-receipt .sully-chat-transfer-status { color: #524f59; }

/* 分享如银纸，剧场、彼方、跑团等沉浸记录沿用心象的深银。 */
.sully-chat-root {
    --halo-card-art: var(--halo-paper); --halo-card-slice: 24% 8%; --halo-card-edge: 6px 7px;
    --halo-card-width: calc(clamp(166px,52cqw,224px) * var(--halo-scale));
    --halo-card-text: #383b4b; --halo-card-title: #282c40; --halo-card-caption: #5b5d72;
    --halo-card-rule: #a5a2b542; --halo-card-inset: #b8b6c51a;
}
.sully-chat-root :is([data-card-kind="collaboration_file"],[data-card-kind="vr_card"],[data-card-kind="sim_card"],[data-card-kind="phone_card"],
    [data-card-kind="theater_card"],[data-card-kind="trpg_card"]), .sully-chat-root .sully-chat-packet {
    --halo-card-art: var(--halo-pay); --halo-card-slice: 40% 10%; --halo-card-edge: 10px 11px;
    --halo-card-width: calc(clamp(178px,56cqw,240px) * var(--halo-scale));
    --halo-card-text: #f2eff7; --halo-card-title: #fffaff; --halo-card-caption: #dddbea;
    --halo-card-rule: #dfd6dc36; --halo-card-inset: #e8e4f015;
}
.sully-chat-root [data-card-kind="collaboration_file"] { --halo-card-width: calc(clamp(164px,50cqw,216px) * var(--halo-scale)); }
.sully-chat-root :is([data-card-kind="vr_card"],[data-card-kind="trpg_card"],[data-card-kind="theater_card"])
    .sully-chat-card-face > .border-b { position: relative; }
.sully-chat-root :is([data-card-kind="vr_card"],[data-card-kind="trpg_card"],[data-card-kind="theater_card"])
    .sully-chat-card-face > .border-b::after {
    content: ""; position: absolute; bottom: -2px; left: 50%; width: 3px; height: 3px;
    background: #dac6a9; transform: rotate(45deg); pointer-events: none;
}
/* 收窄中间的定宽容器，否则跑团和笔友会仍会把卡面撑出头像栏。 */
.sully-chat-root .sully-chat-card-content > :has(> .sully-chat-card-face) { max-width: min(100%,var(--halo-card-width)); }
.sully-chat-root .sully-chat-card-face {
    position: relative; isolation: isolate; max-width: min(100%,var(--halo-card-width)); min-width: 0; box-sizing: border-box;
    border: 0 !important; border-radius: 0 !important; background: none !important; box-shadow: none !important;
    padding: 4px 5px;
    color: var(--halo-card-text) !important; font-family: var(--halo-serif) !important;
}
/* 九宫格只拉伸纸面中间，长卡片仍保留原作角线的尺寸。 */
.sully-chat-root .sully-chat-card-face::before {
    content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    border-image: var(--halo-card-art) var(--halo-card-slice) fill / var(--halo-card-edge) / 0 stretch;
}
.sully-chat-root .sully-chat-card-face > :where(div,span,summary):is([class*="px-"],[class*="p-3"],[class*="p-4"]) {
    padding-inline: 8px; padding-block: 4px;
}
.sully-chat-root .sully-chat-card-face > .border-t { padding-block: 3px; font-size: 9px; }
.sully-chat-root .sully-chat-card-face :is(.text-sm,.text-base) { font-size: calc(clamp(11px,3.05cqw,13px) * var(--halo-scale)); line-height: 1.4; }
.sully-chat-root .sully-chat-card-face :is(.font-bold,.font-semibold) { font-weight: 500; }
.sully-chat-root .sully-chat-card-face .min-w-0:has(> .uppercase + .truncate) {
    display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap;
}
.sully-chat-root .sully-chat-card-face .uppercase:has(+ .truncate) {
    order: 1; font-size: 8px; line-height: 1.2; letter-spacing: .09em;
}
.sully-chat-root .sully-chat-card-face blockquote { margin-top: 5px; padding-left: 6px; border-left-width: 1px; }
.sully-chat-root .sully-chat-card-face > :is(.sully-chat-card-banner,.sully-chat-card-media) {
    max-height: clamp(52px,17cqw,76px);
}
.sully-chat-root .sully-chat-card-face :where(div,span,p,small,strong,h4,blockquote,button,summary,svg):not(:where(.sully-chat-card-media *, .sully-chat-qr-surface *)) {
    color: inherit !important; font-family: inherit !important; border-color: var(--halo-card-rule) !important;
}
.sully-chat-root .sully-chat-card-face :is(.font-bold,.font-semibold,.font-black,strong,h4):not(:where(.sully-chat-card-media *)) {
    color: var(--halo-card-title) !important;
}
.sully-chat-root .sully-chat-card-face :is(small,.uppercase,.italic,.border-t):not(:where(.sully-chat-card-media *)) {
    color: var(--halo-card-caption) !important;
}
.sully-chat-root :is([data-card-kind="chat_forward"],[data-card-kind="collaboration_file"],[data-card-kind="friend_feed_share_card"],
    [data-card-kind="friend_feed_card"],[data-card-kind="music_card"],[data-card-kind="webpage_card"],[data-card-kind="xhs_card"],
    [data-card-kind="social_card"],[data-card-kind="news_card"],[data-card-kind="world_card"],[data-card-kind="room_card"],
    [data-card-kind="novel_card"],[data-card-kind="mcd_card"],[data-card-kind="luckin_card"],[data-card-kind="life_card"],
    [data-card-kind="group_topic_card"],[data-card-kind="sully_help_card"],[data-card-kind="score_card"])
    .sully-chat-card-face :is(.border-t,small) { letter-spacing: .035em; }
.sully-chat-root .sully-chat-card-face :where(div,span,blockquote,button):is([class*="bg-"],[style*="background"]):not(:where(
    .sully-chat-card-media,.sully-chat-card-media *,[style*="url("],.sully-chat-qr-surface,.sully-chat-qr-surface *,
    .sully-chat-swatch-dot,.sully-chat-badge-dot,.sully-chat-page-dot,.sully-chat-meter-fill)) {
    background: var(--halo-card-inset) !important;
}
.sully-chat-root .sully-chat-card-face .absolute.pointer-events-none[style*="radial-gradient"] {
    background: none !important; box-shadow: none !important;
}
.sully-chat-root .sully-chat-card-face :is(button:focus-visible,summary:focus-visible),
.sully-chat-root .sully-chat-card-face:focus-visible { outline: 2px solid var(--halo-card-caption); outline-offset: -3px; }
.sully-chat-root .sully-chat-card-face button:not(:disabled):active { box-shadow: inset 0 0 0 1px var(--halo-card-caption); }
.sully-chat-root .sully-chat-card-face .sully-chat-card-banner {
    --halo-card-inset: transparent; --halo-card-title: #fffaff;
    background: linear-gradient(125deg,#494d60,#626579 72%,#76798b) !important; color: #faf8fc !important;
}
.sully-chat-root [data-card-kind="music_card"] .sully-chat-card-face .rounded-full:has(> img) {
    box-shadow: 0 0 0 1px #fff,0 0 5px 2px #fff9 !important;
}
.sully-chat-root [data-card-kind="collaboration_file"] .sully-collaboration-file-icon,
.sully-chat-root [data-card-kind="collaboration_file"] .sully-collaboration-file-action {
    border: 1px solid var(--halo-card-rule); border-radius: 3px;
}
.sully-chat-root .sully-collaboration-file > span:first-child { gap: 7px; padding-block: 6px; }
.sully-chat-root .sully-collaboration-file-icon { width: 28px; height: 32px; }
.sully-chat-root .sully-collaboration-file-icon > svg { width: 17px; height: 17px; }
.sully-chat-root .sully-collaboration-file-icon > span { padding: 0 2px; white-space: nowrap; line-height: 1.1; }
.sully-chat-root .sully-collaboration-file-action { position: absolute; bottom: 5px; right: 12px; width: 16px; height: 16px; }
.sully-chat-root .sully-collaboration-file-action > svg { width: 10px; height: 10px; }
.sully-chat-root .sully-collaboration-file > .border-t { padding-right: 32px; }
.sully-chat-root .sully-collaboration-file-detail { margin-top: 2px; font-size: 9px; line-height: 1.25; }
.sully-chat-root .sully-collaboration-file-name { font-size: 12px; }
.sully-chat-root .sully-chat-card-face:where(.sully-chat-packet,.friend-feed-note) { padding: 8px 12px; }
.sully-chat-root .sully-chat-card-face.friend-feed-share-card { padding-inline: 12px; }
.sully-chat-root .sully-chat-card-face :is(.text-red-600,.text-red-700) { color: #924456 !important; }
.sully-chat-root [data-card-kind="html_card"] .sully-html-source-bar { font-family: var(--halo-serif); color: #494c60; }
.sully-chat-root [data-card-kind="html_card"] .sully-html-source-bar:has([aria-expanded="true"]) { background: #eeedf4; }

.sully-chat-root .sully-chat-inputbar { background: transparent; box-shadow: none; border: 0; backdrop-filter: none; }
.sully-chat-root .sully-chat-composer {
    display: grid; grid-template-columns: 8% minmax(0,1fr) 12.3%; align-items: start; gap: 0;
    min-height: calc(148 * var(--halo-v)); padding: calc(25 * var(--halo-v)) 3.5% calc(20 * var(--halo-v)) 5.3%;
}
.sully-chat-root :is(.sully-chat-actions-button,.sully-chat-input-wrap,.sully-chat-send-button) {
    width: 100%; min-height: calc(71 * var(--halo-v)); border: 0; border-radius: 0; box-shadow: none;
}
.sully-chat-root :is(.sully-chat-actions-button,.sully-chat-send-button) { height: calc(71 * var(--halo-v)); padding: 0; }
.sully-chat-root .sully-chat-actions-button { background: transparent; color: #191f31; }
.sully-chat-root .sully-chat-actions-button svg { width: calc(40 * var(--halo-u)); }
.sully-chat-root .sully-chat-input-wrap { padding: 0; background: var(--halo-input) center / 100% 100% no-repeat; }
.sully-chat-root .sully-chat-textarea { min-height: calc(71 * var(--halo-v)); padding: 2px 0 2px 6%; align-content: center; color: var(--halo-ink); font-family: var(--halo-serif); }
.sully-chat-root .sully-chat-textarea::placeholder { font: italic calc(23 * var(--halo-u))/1.3 var(--halo-serif); letter-spacing: .24em; color: #30364c; }
.sully-chat-root .sully-chat-input-wrap button { padding: 0; width: 13.5%; align-self: stretch; display: grid; place-items: center; color: #33394f; }
.sully-chat-root .sully-chat-input-wrap button svg { width: calc(32 * var(--halo-u)); }
.sully-chat-root .sully-chat-send-button { background: var(--halo-send) center / 100% 100% no-repeat; color: #f8f8fc; }
.sully-chat-root .sully-chat-send-button svg { width: calc(33 * var(--halo-u)); }
.sully-chat-root .sully-chat-send-button:disabled { opacity: .65; }


/* 加号保留完整的触控区域，星影仅在图标下面。 */
.sully-chat-root .sully-chat-panel:has(.sully-chat-action-page) { background: #f1f0f5; border: 0; box-shadow: none; }
.sully-chat-root .sully-chat-action-page { grid-template-rows: repeat(2,minmax(68px,auto)); gap: 7px 3px; padding: 12px 10px 8px; }
.sully-chat-root .sully-chat-action-page > button { gap: 2px; color: #514f58; }
.sully-chat-root .sully-chat-action-page > button > :first-child {
    position: relative; isolation: isolate; display: grid; place-items: center;
    width: 46px; height: 43px; background: transparent; color: #555361; border: 0; border-radius: 0; box-shadow: none;
}
.sully-chat-root .sully-chat-action-page > button > :first-child::before {
    content: ""; position: absolute; z-index: -1; pointer-events: none; inset: 5px 6px;
    background: var(--halo-star) center / contain no-repeat; opacity: .18; filter: blur(1.4px);
}
.sully-chat-root .sully-chat-action-page > button > :first-child > div {
    display: grid; place-items: center; width: 100%; height: 100%; background: none; color: inherit; border: 0; box-shadow: none;
}
.sully-chat-root .sully-chat-action-page :is(svg,img) { width: 19px; height: 19px; }
/* 用本地线描图标呈现戳一戳，离线时也能辨认。 */
.sully-chat-root .sully-chat-action-page img[alt="poke"] {
    content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23555361' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8.5 20.5h5.8c2.1 0 3.4-1.5 3.7-3.4l.6-4.4c.2-1.1-.8-2-1.8-1.7l-1.1.4c-.4-1.4-2-1.6-2.9-.7-.5-1.2-1.8-1.3-2.6-.6l-.5-5.7c-.2-1.9-3-1.7-2.9.3l.7 9.2-1.9-1.7c-1.4-1.2-3 .5-2 1.8l3.4 4.7c.4.6 1 1.3 1.5 1.8Z'/%3E%3C/svg%3E");
}
.sully-chat-root .sully-chat-action-page > button > span:last-child { color: #514f58; font: 400 12px/1.4 var(--halo-serif); }
.sully-chat-root .sully-chat-action-page .sully-chat-badge-dot { top: 6px; right: 6px; width: 5px; height: 5px; border: 0; background: #8b8596; }
.sully-chat-root .sully-chat-page-dot { background: #d1ced6; }
.sully-chat-root .sully-chat-page-dot[data-active="true"] { background: #85818f; }

/* 收款详情在聊天舞台内，发起转账只匹配它自己的表单。 */
.sully-chat-transfer-overlay, .sully-chat-transfer-compose > :first-child {
    background: #302e373b; backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.sully-chat-transfer-dialog, .sully-chat-transfer-compose > div:nth-child(2) {
    width: min(100%,330px); max-width: 100%; max-height: 100%; overflow-y: auto;
    border: 0; border-radius: 16px; background: #fcfbfc; color: #37363d; box-shadow: 0 8px 32px #2d2a341a;
    font-family: var(--halo-serif);
}
.sully-chat-transfer-detail-header { margin: 0 22px; padding: 21px 0 15px; border-bottom: 1px solid #e6e4e8; background: none; color: #37363d; }
.sully-chat-transfer-detail-header > :first-child { display: none; }
.sully-chat-transfer-detail-header > div { color: #69686e; }
.sully-chat-transfer-detail-header > div:nth-child(2) { gap: 6px; margin-bottom: 13px; }
.sully-chat-transfer-detail-header > div:nth-child(2) > * { background: none; padding: 0; color: #57555e; }
.sully-chat-transfer-detail-header .sully-chat-transfer-detail-amount { color: #323138; font: 400 32px/1.2 var(--halo-serif); overflow-wrap: anywhere; }
.sully-chat-transfer-detail-body { padding: 14px 22px 18px; }
.sully-chat-transfer-detail-body > div:not(:has(button)) {
    display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
    margin: 0; padding: 5px 0; background: transparent; font: 400 13px/1.55 var(--halo-serif);
}
.sully-chat-transfer-detail-body > div:not(:has(button)) > :first-child { flex: none; color: #69686e; font: inherit; }
.sully-chat-transfer-detail-body > div:not(:has(button)) > :last-child { color: #37363d; font: inherit; text-align: right; overflow-wrap: anywhere; }
.sully-chat-transfer-dialog button, .sully-chat-transfer-compose button {
    min-height: 42px; border: 0; border-radius: 8px; background: #efedf1;
    color: #48464e; font: 400 14px/1.4 var(--halo-serif); box-shadow: none;
}
.sully-chat-transfer-dialog .sully-chat-transfer-accept, .sully-chat-transfer-compose button:last-child { background: #65636f; color: #fff; }
.sully-chat-transfer-compose h3 { text-align: left; font: 500 17px/1.5 var(--halo-serif); color: #37363d; }
.sully-chat-transfer-compose input { border-radius: 7px; color: #37363d; background: #f1f0f3; font: 400 16px/1.5 var(--halo-serif); }
.sully-chat-transfer-compose input::placeholder { color: #706e75; }


/* 内嵌 SVG 使预设可离线应用及单独导出。 */
.sully-chat-root {
    --halo-orbits: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 941 1670%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%22.95%22 y2=%22.94%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffffff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23fff9eb%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.6%22 stop-color=%22%23ffe9c2%22 stop-opacity=%220.95%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220.04%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22q%22 x1=%220%22 y1=%22.88%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff9eb%22 stop-opacity=%220.35%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23f4d6ad%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.88%22 stop-color=%22%23fff%22 stop-opacity=%220.98%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220.24%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22c%22 x1=%22.12%22 y1=%220%22 x2=%22.78%22 y2=%22.97%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe7bc%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23cfab85%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23f7e4ce%22 stop-opacity=%220.9%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22f%22 x2=%221%22 y2=%22.26%22%3E%3Cstop offset=%220%22 stop-color=%22%23aba9c1%22 stop-opacity=%220.82%22/%3E%3Cstop offset=%220.52%22 stop-color=%22%23aaa8bd%22 stop-opacity=%220.87%22/%3E%3Cstop offset=%221%22 stop-color=%22%23b9b8cb%22 stop-opacity=%220.53%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M208 -9Q394 20 521 132%22 fill=%22none%22 stroke=%22%23fff7%22 stroke-width=%220.75%22/%3E%3Cpath d=%22M410 -6C639 96 785 273 870 550%22 fill=%22none%22 stroke=%22url%28%23g%29%22 stroke-width=%221.45%22/%3E%3Cpath d=%22M958 149C776 124 613 271 565 440%22 fill=%22none%22 stroke=%22url%28%23q%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M396 727Q459 650 532 580%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.35%22/%3E%3Cpath d=%22M-20 1362Q76 1466 220 1550%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.05%22/%3E%3Cpath d=%22M486 1670Q705 1494 958 1281%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.2%22/%3E%3Cellipse cx=%22854%22 cy=%221325%22 rx=%22162%22 ry=%22162%22 fill=%22none%22 stroke=%22url%28%23c%29%22 stroke-width=%221.35%22/%3E%3Cpath d=%22M55.5 228H888V1522.4H55.5ZM822.6 96V155%22 fill=%22none%22 stroke=%22url%28%23f%29%22 stroke-width=%221%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M55.5 224.6l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 224.6l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M55.5 1519.0l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1519.0l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%238c8999%22 d=%22M709 223.5l4 4-4 4-4-4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1161.6l3.9 3.9-3.9 3.9-3.9-3.9z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1483.7l2.3 2.3-2.3 2.3-2.3-2.3z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M822.6 154.5l1.5 1.5-1.5 1.5-1.5-1.5z%22/%3E%3C/svg%3E");
    --halo-paper: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 246 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 14L14 .8H245L245.5 59L231 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 14L14 .8H245L245.5 59L231 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 14L14 .8%22 fill=%22none%22 stroke=%22%23d4bb9e%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M231 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M233 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M16 2h179%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-night: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 290 78%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23434757%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23464a5b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23585c6d%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%236c6e7f%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.34%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.47%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 24V5l4-4h21M270 77h14l5-5V57%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22290%22 height=%2278%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M5 15v-10h10M275 5h10v10M5 63v10h10M285 63v10h-10%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%220.72%22/%3E%3C/svg%3E");
    --halo-psyche: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 677 302%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23434757%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23464a5b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23585c6d%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%236c6e7f%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.47%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 28V5l4-4h25M652 301h19l5-5V276%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M2 279L24 300H2ZM655 301L676 280V301Z%22 fill=%22%23c5c1c9%22 stroke=%22%23f7ead6%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22677%22 height=%22302%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M1 278l1 21h22M655 301l21 -21%22 fill=%22none%22 stroke=%22%23fff3df%22 stroke-width=%221.2%22/%3E%3Cpath d=%22M20 35v-15h15M642 20h15v15M20 267v15h15M657 267v15h-15%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%221%22/%3E%3Cdefs%3E%3ClinearGradient id=%22r%22 gradientUnits=%22userSpaceOnUse%22 x1=%2230%22 x2=%22643%22 y1=%2285%22 y2=%2285%22%3E%3Cstop offset=%220%22 stop-color=%22%23d2b68e%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.48%22 stop-color=%22%23f6e0bb%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4c9a3%22 stop-opacity=%220.15%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22s%22 gradientUnits=%22userSpaceOnUse%22 x1=%2230%22 x2=%2230%22 y1=%22102%22 y2=%22276%22%3E%3Cstop offset=%220%22 stop-color=%22%23d6bd97%22 stop-opacity=%220%22/%3E%3Cstop offset=%220.24%22 stop-color=%22%23d6bd97%22 stop-opacity=%220.73%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23dcc19d%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%221%22 stop-color=%22%23dcc19d%22 stop-opacity=%220%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M30 85.5H318M343 85.5H643%22 fill=%22none%22 stroke=%22url%28%23r%29%22 stroke-width=%221.25%22/%3E%3Cpath fill=%22%23f0d5aa%22 d=%22M330.5 80.7l4.8 4.8-4.8 4.8-4.8-4.8z%22/%3E%3Cpath fill=%22%23a09488%22 d=%22M330.5 83.3l2.2 2.2-2.2 2.2-2.2-2.2z%22/%3E%3Cpath fill=%22%23fbe3c4%22 d=%22M330.5 84.5l1 1-1 1-1-1z%22/%3E%3Cpath d=%22M30 102v174%22 fill=%22none%22 stroke=%22url%28%23s%29%22 stroke-width=%221%22/%3E%3Cpath d=%22M517 302Q573 207 677 145%22 fill=%22none%22 stroke=%22%23e4d2ba%22 stroke-width=%221%22/%3E%3C/svg%3E");
    --halo-pay: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 457 110%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23575b6b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23494d5f%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23626578%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%237c7d91%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 24V5l4-4h21M413 109h38l5-5V65%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M2 87L24 108H2ZM416 109L456 69V109Z%22 fill=%22%23c5c1c9%22 stroke=%22%23f7ead6%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22457%22 height=%22110%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M1 86l1 21h22M416 109l40 -40%22 fill=%22none%22 stroke=%22%23fff3df%22 stroke-width=%221.2%22/%3E%3Cpath d=%22M5 15v-10h10M442 5h10v10M5 95v10h10M452 95v10h-10%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%220.72%22/%3E%3C/svg%3E");
    --halo-input: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 684 71%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x2=%221%22 y2=%22.3%22%3E%3Cstop offset=%220%22 stop-color=%22%23f4f3f9%22 stop-opacity=%220.42%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23f7f6fb%22 stop-opacity=%220.72%22/%3E%3Cstop offset=%221%22 stop-color=%22%23efeef6%22 stop-opacity=%220.62%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 .8H683V53L666 70H1Z%22 fill=%22url%28%23g%29%22 stroke=%22%23c8c6d6%22 stroke-width=%221.1%22/%3E%3Cpath d=%22M4 10V4h8M671 4h9v8M4 59v8h10%22 fill=%22none%22 stroke=%22%23d5d1dd%22 stroke-width=%221%22/%3E%3Cpath d=%22M667 70l15-15%22 fill=%22none%22 stroke=%22%23dfc7a7%22 stroke-width=%220.85%22/%3E%3C/svg%3E");
    --halo-send: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 108 71%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%221%22 x2=%221%22 y2=%22.3%22%3E%3Cstop offset=%220%22 stop-color=%22%239695a6%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23626779%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23797c8f%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23b7b5c0%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 70 27 22 59 1H107L81 70Z%22 fill=%22url%28%23g%29%22 stroke=%22%23e6dfdf%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M26 25 38 2h18M81 70l6-16-17 16%22 fill=%22none%22 stroke=%22%23efd7b2%22 stroke-width=%220.85%22/%3E%3C/svg%3E");
    --halo-pulse: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 18%22 preserveAspectRatio=%22none%22%3E%3Ccircle cx=%222%22 cy=%229%22 r=%221.1%22 fill=%22%2377778a%22/%3E%3Cpath d=%22M14.0 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M17.3 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M20.6 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M23.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M27.2 5.0v8%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M30.5 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M33.8 1.5v15%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M37.1 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M40.4 3.5v11%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M43.7 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M47.0 5.5v7%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M50.3 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M53.6 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M56.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M60.2 3.5v11%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M63.5 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M66.8 2.5v13%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M70.1 6.5v5%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M73.4 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M76.7 2.0v14%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M80.0 6.5v5%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M83.3 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M86.6 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M89.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M93.2 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M96.5 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3C/svg%3E");
    --halo-long: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 578 116%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8H577L577.5 101L563 115.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8H577L577.5 101L563 115.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8%22 fill=%22none%22 stroke=%22%23dfc9ac%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M563 115.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M565 4h7l2 3v4M4 104v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M22 2h421%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-plain: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 217 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8H216L216.5 59L202 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8H216L216.5 59L202 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8%22 fill=%22none%22 stroke=%22%23dfc9ac%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M202 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M204 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M22 2h158%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-voice: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 440 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 14L14 .8H439L439.5 59L425 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 14L14 .8H439L439.5 59L425 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 14L14 .8%22 fill=%22none%22 stroke=%22%23d4bb9e%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M425 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M427 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M16 2h321%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-back: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2032%22%20aria-hidden%3D%22true%22%3E%3Cpath%20d%3D%22m17%201-7%2015%206%2014L2%2017l6-2Z%22%20fill%3D%22%23363b4b%22%2F%3E%3Cpath%20d%3D%22m11%2015-9%202%207%201z%22%20fill%3D%22%239297a8%22%2F%3E%3C%2Fsvg%3E");
    --halo-lightning: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2032%22%20aria-hidden%3D%22true%22%3E%3Cpath%20d%3D%22m19%201-4%209-4%204%204%202L2%2030l6-13-5-1%208-8Z%22%20fill%3D%22%23424653%22%2F%3E%3Cpath%20d%3D%22m11%208%203%202-6%207-5-1z%22%20fill%3D%22%23838496%22%2F%3E%3C%2Fsvg%3E");
    --halo-star: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 40 40%27%3E%3Cpath fill=%27%23968fa4%27 d=%27M20 1Q22 17 39 20Q22 23 20 39Q17 23 1 20Q17 17 20 1Z%27/%3E%3C/svg%3E");
}
`,Ar={voiceBarBg:"#f4f3f8",voiceBarActiveBg:"#e7e6ef",voiceBarBtnColor:"#d8d6e3",voiceBarWaveColor:"#686c82",voiceBarTextColor:"#34394e"},Mr={format:"sullyos-chat-decoration",version:1,name:"银晕",parts:{layout:{chatAvatarMode:"every_message",chatAvatarShape:"circle",chatAvatarSize:"small",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatAvatarOffsetY:8,chatSnapToEdge:!1,chatBubbleIndent:0,chatBubbleFontSize:0,chatBubbleLineHeight:0,chatBubbleStyle:"flat",chatMessageSpacing:"default",chatShowTimestamp:"always",chatTimestampPosition:"below_avatar",chatHeaderStyle:"default",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatHideHeaderBuffs:!1,chatStatusStyle:"dot",chatInputStyle:"rounded",chatSendButtonStyle:"circle",chatModuleAlign:"center"},bubbles:{id:"silver-halo",name:"银晕",type:"custom",ai:{...Ar,textColor:"#202536",backgroundColor:"#f4f3f8",borderRadius:0,opacity:1,tailMode:"none"},user:{...Ar,textColor:"#f8f7fb",backgroundColor:"#4a4e60",borderRadius:0,opacity:1,tailMode:"none"}},background:{image:null,style:"plain"},psyche:{styleId:"minimal"},css:En}},Sn=[{id:"builtin-acid-orbit",name:"星轨 · 深空",read:()=>jt(structuredClone(yn))},{id:"builtin-acid-orbit-lavender",name:"星轨 · 雾紫",read:()=>jt(structuredClone(jn))},{id:"builtin-silver-halo",name:Mr.name,read:()=>jt(structuredClone(Mr))}],Nr=[["collection","你的聊天装扮，都在这里","这里展示你制作和导入的白框、气泡、头像框、聊天背景、心象与提示音。按分类挑选，点开就能预览。","下一步"],["mine","看看当前角色穿了什么","点右上角「我的」，进入这个角色的搭配。",""],["outfit","这是当前聊天角色的搭配","搭配栏里可以自由组合已收藏的作品。「保存当前搭配」只存入搭配栏，不会混进外面的作品预设。这里的预览使用示例聊天。","知道了"],["outfit-back","回到你的作品收藏","点左上角「返回」，再认识一下导入和分享。",""],["import","把喜欢的装扮带回来","点击「导入装扮」。分享码、CSS、文件和分享图片，都从同一个入口导入。",""],["import-page","一种入口，多种导入方式","分享码会自动识别类型；旧 CSS 没有署名时，先确认自制或外部导入。文件与相册也可以分别选择。","看看分享"],["share","把自己的创作分享出去","点击「分享装扮」，进入统一的作者页面。",""],["share-page","文件、图片，或一枚分享码","文件分享和图片分享可直接导出。码分享需要投稿审核，通过后获得专属码；所有分类的作品和提交都在同一个作者页面。","完成引导"]];function An({step:e,onNext:r,onSkip:o}){const s=Nr[e],[i,c]=n.useState(()=>!!document.querySelector("dialog[open]"));n.useEffect(()=>{const b=()=>c(!!document.querySelector("dialog[open]")),C=new MutationObserver(b);return C.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]}),b(),()=>C.disconnect()},[]);const[w,E]=n.useState(null);return n.useEffect(()=>{var B;if(E(null),!s||i)return;const b=document.querySelector(`[data-dress-guide="${s[0]}"]`);if(!b)return;(B=b.scrollIntoView)==null||B.call(b,{block:"nearest",inline:"nearest"});const C=()=>{const A=b.getBoundingClientRect();E({left:A.left,top:A.top,width:A.width,height:A.height})},M=new ResizeObserver(C);return M.observe(b),C(),window.addEventListener("resize",C),document.addEventListener("scroll",C,!0),()=>{M.disconnect(),window.removeEventListener("resize",C),document.removeEventListener("scroll",C,!0)}},[e,s,i]),!s||i?null:Qa.createPortal(t.jsxs("div",{className:"dress-guide-layer",children:[w&&t.jsx("div",{"aria-hidden":"true",className:"dress-guide-focus",style:w}),t.jsxs("section",{role:"region","aria-label":"聊天装扮使用引导","aria-live":"polite",className:"dress-guide-note",children:[t.jsxs("header",{children:[t.jsxs("small",{children:["认识聊天装扮 · ",e+1,"/",Nr.length]}),t.jsx("button",{onClick:o,children:"跳过引导"})]}),t.jsx("h3",{children:s[1]}),t.jsx("p",{children:s[2]}),s[3]?t.jsxs("button",{className:"dress-guide-next",onClick:r,children:[s[3]," →"]}):t.jsx("small",{className:"dress-guide-wait",children:"轻点高亮的按钮，继续体验"})]})]}),document.body)}const Xr="sullyos_chat_wardrobe_guide_v2_done";let Ge=!1;function Mn(){try{return!Ge&&!localStorage.getItem(Xr)}catch{return!Ge}}function Nn(){Ge=!0;try{localStorage.setItem(Xr,"1")}catch{}}const Va=[["all","全部"],["appearance","桌面主题"],["chat","全部聊天"],["whitebox","白框"],["bubbles","气泡"],["avatar","头像框"],["background","聊天背景"],["psyche","心象"],["profile","角色名片"],["sound","提示音"],["collaboration","协同工作"],["date","见面界面"],["story","剧情界面"],["schedule","日程表"],["journal","交换日记"]];function ze(e){var i,c,w,E;const r=e.parts;if(r.collaboration)return["collaboration"];if(r.date)return["date"];if(r.story)return["story"];if(r.schedule||r.journal)return[...r.schedule?["schedule"]:[],...r.journal?["journal"]:[]];const o=["chat"],s=(r.css||"").replace(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g,"").trim();return(r.layout||s||Object.keys(r).filter(b=>b!=="css").length>1)&&o.push("whitebox"),r.profile&&o.push("profile"),r.psyche&&o.push("psyche"),r.bubbles&&o.push("bubbles"),((i=r.bubbles)!=null&&i.user.avatarDecoration||(c=r.bubbles)!=null&&c.ai.avatarDecoration||(w=r.css)!=null&&w.includes("/* sully-composer:avatar */"))&&o.push("avatar"),(r.background||(E=r.css)!=null&&E.includes("/* sully-composer:background */"))&&o.push("background"),r.sound!==void 0&&o.push("sound"),o}function zr(e){var s,i,c,w,E;const r=e.parts,o=[];return r.collaboration&&o.push("协同工作（全局）"),r.date&&o.push("见面界面"),r.story&&o.push("剧情界面（全局）"),r.journal&&o.push("交换日记（全局）"),r.schedule&&o.push("日程表（全局）"),r.profile&&o.push("角色名片"),r.psyche&&o.push("心象"),r.layout&&o.push("界面布局"),r.bubbles&&o.push("气泡"),((s=r.bubbles)!=null&&s.user.avatarDecoration||(i=r.bubbles)!=null&&i.ai.avatarDecoration||(c=r.css)!=null&&c.includes("/* sully-composer:avatar */"))&&o.push("头像框"),(r.background||(w=r.css)!=null&&w.includes("/* sully-composer:background */"))&&o.push("聊天背景"),r.sound!==void 0&&o.push("提示音"),(E=r.css)!=null&&E.replace(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g,"").trim()&&o.push("白框 / 自定义样式（以预览为准）"),o.join(" · ")||"作者提供的聊天样式"}const zn=["appearance","schedule","journal"];function Be(e,r){const o=e.some(s=>zn.includes(s));return r==="appearance"?o:!o}function se(e){return!!(e.parts.schedule||e.parts.journal)}function Bn({codePanel:e,busy:r,onFile:o,onCss:s,onCssBatch:i,initialCss:c,initialCategory:w="whitebox"}){var Y;const[E,b]=n.useState(c?"css":"code"),C=n.useRef(null),M=n.useRef(null),[B,A]=n.useState(w),[f,d]=n.useState((c==null?void 0:c.text)||""),[m,h]=n.useState((c==null?void 0:c.name)||"导入的"+(((Y=fe.find(([S])=>S===w))==null?void 0:Y[1])||"装扮")),[v,x]=n.useState(""),[U,q]=n.useState(""),[$,k]=n.useState(""),[G,z]=n.useState(!1),[O,Q]=n.useState(null),Z=n.useMemo(()=>{try{return Zr(f)}catch{return null}},[f]);qa(()=>r||G?!0:O?(Q(null),!0):!1,35);const tt=n.useMemo(()=>{if(!f.trim())return null;try{return Me(f,m,B)}catch{return null}},[f,m,B]),H=()=>{var I,g;const S=Me(((I=Z==null?void 0:Z[0])==null?void 0:I.code)||f,((g=Z==null?void 0:Z[0])==null?void 0:g.name)||m.trim()||"导入的装扮",B);if(!S.origin&&!v)throw Error("请选择这份 CSS 是自制还是外部导入");return{...S,origin:S.origin||{kind:v,credit:U.trim()||void 0}}},J=S=>{var g;const I=(g=S.target.files)==null?void 0:g[0];S.target.value="",I&&o(I)};return t.jsxs("section",{className:"beauty-import-hub",children:[t.jsx("nav",{"aria-label":"导入方式",children:[["code","用码领取"],["css","直接 CSS"],["file","文件 / 图片"]].map(([S,I])=>t.jsx("button",{disabled:r||G,"aria-pressed":E===S,onClick:()=>b(S),children:I},S))}),E==="code"&&e,E==="file"&&t.jsxs("div",{className:"beauty-import-files",children:[t.jsx("h3",{children:"把装扮带进来"}),t.jsx("p",{children:"选择预设原文件，或带有装扮信息的分享原图。普通图片会作为聊天背景导入。"}),t.jsx("input",{hidden:!0,ref:C,type:"file",accept:"*/*","aria-label":"装扮文件",onChange:J}),t.jsx("input",{hidden:!0,ref:M,type:"file",accept:"image/*","aria-label":"装扮相册图片",onChange:J}),t.jsxs("button",{disabled:r,onClick:()=>{var S;return(S=C.current)==null?void 0:S.click()},children:["从文件选择 ",t.jsx("span",{children:"JSON / ZIP / CSS / TXT"})]}),t.jsxs("button",{disabled:r,onClick:()=>{var S;return(S=M.current)==null?void 0:S.click()},children:["从相册选择 ",t.jsx("span",{children:"分享原图 / 聊天背景"})]})]}),E==="css"&&t.jsxs("div",{className:"beauty-import-css",children:[Z&&t.jsxs("p",{role:"status",children:["识别到旧版白框合集，共 ",Z.length," 份。确认来源后一起导入，预览展示第一份。"]}),!Z&&t.jsxs("label",{children:["装扮名称",t.jsx("input",{value:m,maxLength:60,onChange:S=>{h(S.target.value),Q(null)}})]}),t.jsxs("label",{children:["粘贴 CSS / 旧版白框码",t.jsx("textarea",{"aria-label":"待导入 CSS",spellCheck:!1,value:f,onChange:S=>{d(S.target.value),x(""),Q(null),k("")},placeholder:"粘贴作者分享的完整 CSS，保留开头署名"})]}),tt!=null&&tt.origin?t.jsxs("div",{className:"beauty-import-credit",children:["署名：",tt.origin.credit,t.jsxs("p",{children:[tt.origin.allowRemix===!1?"禁止二改":tt.origin.allowRemix===!0?"允许二改":"未注明二改规则"," · ",tt.origin.allowRedistribute===!1?"禁止二次传播":tt.origin.allowRedistribute===!0?"允许二次传播":"未注明传播规则"]})]}):t.jsxs("fieldset",{children:[t.jsx("legend",{children:"未识别到作者署名，请确认来源"}),!Z&&t.jsxs("label",{children:["CSS 类型",t.jsx("select",{"aria-label":"CSS 类型",value:B,onChange:S=>{A(S.target.value),Q(null)},children:fe.filter(([S])=>S!=="sound").map(([S,I])=>t.jsx("option",{value:S,children:I},S))})]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",name:"css-origin",checked:v==="self",onChange:()=>x("self")}),"这是我自制的"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",name:"css-origin",checked:v==="imported",onChange:()=>x("imported")}),"外部导入"]}),t.jsxs("label",{children:["作者署名（选填）",t.jsx("input",{value:U,maxLength:60,onChange:S=>q(S.target.value)})]})]}),$&&t.jsx("p",{role:"alert",children:$}),t.jsxs("div",{className:"beauty-import-actions",children:[t.jsx("button",{disabled:r||G||!f.trim(),onClick:()=>{try{Q(H().preset),k("")}catch(S){k(S.message)}},children:"查看预览"}),t.jsx("button",{disabled:r||G||!f.trim(),onClick:async()=>{if(!G){z(!0),k("");try{if(Z){if(!i)throw Error("请从统一导入入口导入合集");const S=Z.map(I=>{const g=Me(I.code,I.name);if(!g.origin&&!v)throw Error("请选择这份 CSS 是自制还是外部导入");return{preset:g.preset,origin:g.origin||{kind:v,credit:U.trim()||void 0}}});await i(S)}else{const S=H();await s(S.preset,S.origin)}d(""),Q(null)}catch(S){k(S.message)}finally{z(!1)}}},children:G?"导入中…":"保存到装扮库"})]}),O&&t.jsx(ba,{data:O})]})]})}const _n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="evening" x2=".85" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#a2a8cb"/><stop offset=".29" stop-color="#d3d4e8"/><stop offset=".67" stop-color="#f2eef7"/><stop offset="1" stop-color="#ced0e4"/>
    </linearGradient>
    <radialGradient id="mist"><stop stop-color="#fffafa" stop-opacity=".88"/><stop offset="1" stop-color="#fbf7ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="halo"><stop stop-color="#fff4cd" stop-opacity=".7"/><stop offset="1" stop-color="#fff4cd" stop-opacity="0"/></radialGradient>
    <linearGradient id="fan" x2="1" y2=".35"><stop stop-color="#666880"/><stop offset=".6" stop-color="#9292a9"/><stop offset="1" stop-color="#c7c3d7"/></linearGradient>
    <g id="leaf"><path d="M0 0Q-9-7-10-14Q-11-18-7-17Q-4-21-1-17Q2-21 4-18Q9-19 9-14Q8-7 0 0Z" fill="url(#fan)"/><path d="M0 0-6-14M0 0 3-15M0 0-1-15" stroke="#eeeaf4" stroke-width=".45" opacity=".66"/></g>
    <path id="star" d="M0-4Q.5-.5 3 0Q.5.4 0 4Q-.5.4-3 0Q-.5-.5 0-4Z" fill="#fff8e5"/>
  </defs>
  <path fill="url(#evening)" d="M0 0h360v360H0z"/>
  <ellipse cx="200" cy="181" rx="183" ry="146" fill="url(#mist)"/>
  <ellipse cx="300" cy="69" rx="83" ry="19" fill="url(#mist)" transform="rotate(-12 300 69)"/>
  <ellipse cx="82" cy="30" rx="32" ry="31" fill="url(#halo)"/>
  <path d="M84 10a20 20 0 1 0 19 31A21 21 0 0 1 84 10Z" fill="#fff7df"/>
  <g fill="none" stroke-width=".55"><path d="M-8 128C92 119 60 20 201-3M-15 67Q47 42 78-9" stroke="#fff0ca"/><path d="M100 210C43 98 126-30 278 9S325 211 227 221" stroke="#fff" opacity=".48"/><path d="M-3 319c70-7 111 37 199 42M1 353c76-64 170 38 287-3s48-57 83-72" stroke="#ffefd0"/></g>
  <g fill="#fff7e4"><circle cx="49" cy="40" r=".8"/><circle cx="59" cy="13" r=".75"/><circle cx="104" cy="20" r=".6"/><circle cx="115" cy="36" r="1"/><circle cx="124" cy="16" r=".7"/><circle cx="56" cy="84" r=".7"/><circle cx="72" cy="67" r=".9"/><circle cx="122" cy="61" r=".7"/><circle cx="285" cy="52" r=".7"/><circle cx="320" cy="67" r="1"/><circle cx="316" cy="110" r=".7"/><circle cx="303" cy="83" r=".75"/><circle cx="247" cy="32" r=".65"/><circle cx="80" cy="334" r=".9"/></g>
  <use href="#star" x="116" y="14"/><use href="#star" x="73" y="84"/><use href="#star" x="275" y="40"/><use href="#star" transform="translate(58 323) scale(.6)"/>
  <g opacity=".64"><path d="M362 330q-27 13-72 29m56-23q-9-5-12-18m-10 24q-18 1-27-8m52 1q2-12 8-19m-36 29q-3 9-12 15" fill="none" stroke="#797992" stroke-width="1.65"/>
  <use href="#leaf" transform="translate(334 319) rotate(-19)"/><use href="#leaf" transform="translate(299 335) rotate(-64) scale(.82)"/><use href="#leaf" transform="translate(353 317) rotate(21) scale(1.15)"/><use href="#leaf" transform="translate(312 353) rotate(-112) scale(.73)"/></g>
</svg>
`,Pn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sky" x2=".65" y2="1"><stop stop-color="#8eafa4"/><stop offset=".32" stop-color="#c5d9d3"/><stop offset=".65" stop-color="#edf3ef"/><stop offset="1" stop-color="#b5cfca"/></linearGradient>
    <radialGradient id="fog"><stop stop-color="#f9f9ef"/><stop offset="1" stop-color="#f4f8f3" stop-opacity="0"/></radialGradient>
    <linearGradient id="green" x2="1" y2=".65"><stop stop-color="#415c50"/><stop offset=".49" stop-color="#749581"/><stop offset=".52" stop-color="#9bae8c"/><stop offset="1" stop-color="#c0ca99"/></linearGradient>
    <linearGradient id="drop" x2=".65" y2="1"><stop stop-color="#91afa5" stop-opacity=".15"/><stop offset=".58" stop-color="#94b7ad" stop-opacity=".65"/><stop offset="1" stop-color="#fbfff6"/></linearGradient>
    <g id="leaf"><path d="M0 0Q-8-12 2-26Q7-31 10-35Q13-22 7-9Q4-3 0 0Z" fill="url(#green)"/><path d="M0 0Q4-14 10-34" fill="none" stroke="#d1d6ab" stroke-width=".5"/></g>
    <g id="bead"><path d="M0-8Q-.4-4-2 .2C-4 5 4 5 2 0Q.7-3 0-8Z" fill="url(#drop)" stroke="#e2f4eb" stroke-width=".45"/><circle cx=".7" cy="1.6" r=".8" fill="white"/></g>
  </defs>
  <path fill="url(#sky)" d="M0 0h360v360H0z"/><ellipse cx="196" cy="175" rx="145" ry="146" fill="url(#fog)"/>
  <g fill="none" stroke-linecap="round"><path d="M22-8q40 20 109 1M43 0q9 19 11 49M64 7q21 10 31 33M89 5q14 1 32 15" stroke="#596e5a" stroke-width="2.4"/><path d="M51 28 37 48m15-16 17 13M83 24l-5 22M85 24l21 6M111 14l8 11" stroke="#657d66" stroke-width="1.3"/></g>
  <g><use href="#leaf" transform="translate(48 20) rotate(201) scale(.86)"/><use href="#leaf" transform="translate(53 33) rotate(142) scale(.8)"/><use href="#leaf" transform="translate(55 46) rotate(176) scale(.7)"/><use href="#leaf" transform="translate(61 3) rotate(112) scale(.92)"/><use href="#leaf" transform="translate(79 16) rotate(132) scale(.9)"/><use href="#leaf" transform="translate(80 24) rotate(188) scale(.7)"/><use href="#leaf" transform="translate(91 30) rotate(142) scale(.71)"/><use href="#leaf" transform="translate(102 11) rotate(96) scale(.93)"/><use href="#leaf" transform="translate(115 16) rotate(128) scale(.55)"/></g>
  <g fill="none" stroke="#e8f5eb" opacity=".64" stroke-width=".7"><path d="M216 0v23m1 5v5m22-35v56m12-48v12m19-21v81m15-77v36m19-39v104m9-96v42m22-53v73m14-61v20"/></g>
  <use href="#bead" x="304" y="102"/><use href="#bead" x="270" y="82"/><use href="#bead" x="239" y="57"/><use href="#bead" x="335" y="73"/><use href="#bead" x="54" y="74"/><use href="#bead" x="91" y="59"/><use href="#bead" transform="translate(130 33) scale(.75)"/>
  <g fill="none" stroke="#f8fbec" stroke-width=".75" opacity=".85"><ellipse cx="276" cy="344" rx="15" ry="2.1"/><ellipse cx="276" cy="345" rx="35" ry="4.9"/><ellipse cx="276" cy="347" rx="60" ry="8.1"/><ellipse cx="276" cy="350" rx="81" ry="10.8"/><ellipse cx="186" cy="329" rx="17" ry="2"/><ellipse cx="186" cy="330" rx="27" ry="3.6"/><ellipse cx="338" cy="330" rx="12" ry="1.8"/></g>
  <path d="M0 351q47-31 115-6t127 9" fill="none" stroke="#fcf5d7" stroke-width=".9"/><use href="#bead" x="276" y="340"/><use href="#bead" transform="translate(281 321) scale(.6)"/>
</svg>
`,Dn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="page" x2=".77" y2="1"><stop stop-color="#ebd8cd"/><stop offset=".35" stop-color="#f9efea"/><stop offset=".71" stop-color="#fff8ed"/><stop offset="1" stop-color="#f1deca"/></linearGradient>
    <linearGradient id="petal" x2=".7" y2="1"><stop stop-color="#fff7dc"/><stop offset=".7" stop-color="#eccca1"/><stop offset="1" stop-color="#ca9a75"/></linearGradient>
    <linearGradient id="flap" x2=".6" y2="1"><stop stop-color="#fdf3dc"/><stop offset=".68" stop-color="#f0d9ce"/><stop offset="1" stop-color="#d6b5a7"/></linearGradient>
    <radialGradient id="wax" cx=".35" cy=".27" r=".9"><stop stop-color="#d6a98c"/><stop offset=".5" stop-color="#bb8667"/><stop offset=".8" stop-color="#9c674c"/><stop offset="1" stop-color="#d6ae84"/></radialGradient>
    <pattern id="grid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0v9" fill="none" stroke="#bf9e70" opacity=".38" stroke-width=".6"/></pattern>
    <g id="bloom"><g id="one"><path d="M0 0Q-5-2-4-6Q-2-8 0-6Q3-8 4-5Q4-2 0 0Z" fill="url(#petal)" stroke="#edc89e" stroke-width=".3"/></g><use href="#one" transform="rotate(72)"/><use href="#one" transform="rotate(144)"/><use href="#one" transform="rotate(216)"/><use href="#one" transform="rotate(288)"/><circle r="1.4" fill="#b68751"/></g>
    <g id="branch"><g fill="none" stroke="#aa7854" stroke-linecap="round"><path d="M368-5Q326 28 273 30" stroke-width="2.2"/><path d="M335 15q-3 14-16 26m-14-15q-7-4-15-4m31-1q-5-10-13-13m43-2q-5 17-2 23" stroke-width="1.2"/></g><g fill="#cfa970"><path d="M285 29q-13-3-18 3 12 5 18-3m39-14q2-11 10-13-2 9-10 13m-8 24q-9 0-16 8 13 0 16-8"/></g><use href="#bloom" x="332" y="17"/><use href="#bloom" x="307" y="26"/><use href="#bloom" transform="translate(293 22) scale(.68)"/><use href="#bloom" transform="translate(319 38) rotate(26) scale(.77)"/><use href="#bloom" transform="translate(348 26) scale(.61)"/></g>
    <filter id="soft"><feGaussianBlur stdDeviation="1.7"/></filter>
  </defs>
  <path fill="url(#page)" d="M0 0h360v360H0z"/>
  <g fill="none" stroke="#fff9de"><path d="M1 163C65 77 31 2 112-12M-8 65Q40 41 52-10" stroke-width=".75"/><path d="M3 304q71 28 144 53" stroke-width=".5"/></g>
  <use href="#branch" transform="translate(17 15) rotate(5 340 0)" opacity=".18" filter="url(#soft)"/><use href="#branch"/>
  <g transform="rotate(10 30 350)"><path d="M-5 322H105v48H-5z" fill="#f8edda" stroke="#cdb898" stroke-width=".75"/><path d="M-5 326H101v40H-5z" fill="url(#grid)"/></g>
  <g transform="rotate(-12 293 347)"><rect x="206" y="310" width="161" height="75" rx="1.6" fill="#f9edde" stroke="#caa88e" stroke-width=".8"/><path d="m207 311 73 48 86-47" fill="url(#flap)" stroke="#c2a08a" stroke-width=".9"/><path d="m209 380 52-34m51 0 53 34" fill="none" stroke="#d0b59f" stroke-width=".8"/><path d="m205 342 164 2" stroke="#b5895d" stroke-width="1.8"/><path d="m205 341 164 2" stroke="#f8d397" stroke-width=".72"/>
  <g transform="translate(283 345)"><path d="M-12-3Q-12-12-5-12Q1-16 7-11Q13-10 13-3Q16 4 9 10Q4 16-3 12Q-13 13-13 5Z" fill="url(#wax)" stroke="#ae795d" stroke-width="1"/><circle r="9.3" fill="none" stroke="#e6bd97" stroke-width=".8"/><g fill="none" stroke="#f0caa8" stroke-width=".8"><path id="pet" d="M0 0C-6-2-3-9 0-5Q3-8 3-5Q3-2 0 0Z"/><use href="#pet" transform="rotate(72)"/><use href="#pet" transform="rotate(144)"/><use href="#pet" transform="rotate(216)"/><use href="#pet" transform="rotate(288)"/></g></g></g>
</svg>
`;function _e(e){return`.chat-profile-sky { background: url("data:image/svg+xml;base64,${btoa(Array.from(new TextEncoder().encode(e.trim()),o=>String.fromCharCode(o)).join(""))}") center / 100% 100% no-repeat var(--paper); }
.chat-profile-sky i, .chat-profile-sky::before, .chat-profile-sky::after { display: none; }
.chat-profile-dialog:not([data-section="当前"]) .chat-profile-sky { opacity: .62; }`}const Rn=[{id:"silver",name:"月影银笺",customCss:`.chat-profile-dialog { --paper:#f2f0f8; --wash:#d4d3e2; --ink:#34334b; --muted:#55566c; --gold:#ccb68c; --tab-ink:#454559; }
${_e(_n)}`},{id:"tea",name:"雨后青瓷",customCss:`.chat-profile-dialog { --paper:#eef4ed; --wash:#c5d8cd; --ink:#283e3b; --muted:#415c56; --gold:#cfbf8b; --tab-ink:#36534d; }
${_e(Pn)}`},{id:"linen",name:"杏茶手札",customCss:`.chat-profile-dialog { --paper:#fff6e9; --wash:#ead7c3; --ink:#4b3b34; --muted:#705a4c; --gold:#cba57e; --tab-ink:#745843; }
.chat-profile-identity { display:grid; grid-template-columns:52px minmax(0,1fr); align-content:center; align-items:center; gap:4px 14px; text-align:left; }
.chat-profile-identity .chat-profile-portrait { grid-row:span 2; width:48px; margin:0; border-radius:7px; }
.chat-profile-identity h2 { margin:0; align-self:end; }
.chat-profile-identity .chat-profile-remark { margin:0; align-self:start; }
.chat-profile-identity .chat-profile-divider { grid-column:1/-1; margin-top:15px; }
${_e(Dn)}`}],Ln=[{id:"echo",name:"心象",sub:"暗紫 × 暖金，二次元卡牌"},{id:"whisper",name:"心声",sub:"羊皮纸暖色，私密日记"},{id:"minimal",name:"极简",sub:"纯白单色，OOC 调试视图"},{id:"ink",name:"墨迹",sub:"宣纸朱印，水墨卷轴"},{id:"neon",name:"脑域",sub:"赛博青光，神经接驳"},{id:"terminal",name:"内核",sub:"黑底绿字，终端日志"},{id:"stellar",name:"星语",sub:"深空夜蓝，缀星独白"},{id:"tama",name:"心宠",sub:"拓麻歌子，液晶点阵屏"},{id:"pixel",name:"像素",sub:"JRPG 对话框，硬影粗框"},{id:"muji",name:"素净",sub:"性冷淡暖灰，大片留白"},{id:"ins",name:"ins",sub:"白卡软影，feed 碎碎念"},{id:"custom",name:"自定",sub:"三色调教，配你自己的味"}];function On(e,r,o,s){var b;const i={};let c;const w=Ua([Ke(o,r).chatChromeCustomCss,r.chromeCustomCss].filter(Boolean).join(`
`));if((e==="avatar"||e==="background")&&(i.chatSound=ue(r.chromeCustomCss,r.chatSound,o.chatChromeCustomCss,o.chatSound)||{src:"none"},i.chatSoundBound=!1),e==="avatar"){c=structuredClone(s),c.id="decoration-reset-"+crypto.randomUUID(),c.name+="（无头像框）",c.type="custom";for(const C of["user","ai"])delete c[C].avatarDecoration,delete c[C].avatarDecorationX,delete c[C].avatarDecorationY,delete c[C].avatarDecorationScale,delete c[C].avatarDecorationRotate;i.bubbleStyle=c.id,i.chromeCustomCss=be(w,"avatar",""),i.chatDecorationCssIsolated=!0}else e==="bubbles"?i.bubbleStyle="default":e==="background"?(i.chatBackground="",i.chatAppearance={...r.chatAppearance,chatBackgroundStyle:"plain"},i.chromeCustomCss=be(w,"background",""),i.chatDecorationCssIsolated=!0):e==="sound"?(i.chromeCustomCss=Ua(r.chromeCustomCss||""),i.chatSound={src:"none"},i.chatSoundBound=!1):e==="profile"?i.chatProfileAppearance={customCss:""}:e==="psyche"?(i.thinkingChainStyle="echo",i.thinkingChainCustomCss="",i.thinkingChainCustomColors=void 0):e==="whitebox"&&(i.chromeCustomCss="",i.chatDecorationCssIsolated=!0,i.chatAppearance={...te,chatBackgroundStyle:(b=r.chatAppearance)==null?void 0:b.chatBackgroundStyle},i.chatFineTune={enabled:!0},i.chatSound=ue(r.chromeCustomCss,r.chatSound,o.chatChromeCustomCss,o.chatSound)||{src:"none"},i.chatSoundBound=!1);const E=e==="avatar"?["avatar:user","avatar:ai"]:["background","bubbles","profile","psyche"].includes(e)?[e]:[];return{character:Bo(r,i,"character",E,""),bubble:c}}const to=["avatarDecoration","avatarDecorationX","avatarDecorationY","avatarDecorationScale","avatarDecorationRotate"];function qe(e,r,o=[]){if(!r)return e;const s=structuredClone(e);for(const i of["user","ai"]){if(o.includes(i)||s[i].avatarDecoration||!r[i].avatarDecoration)continue;const c=s[i];for(const w of to){const E=r[i][w];E!==void 0&&Object.assign(c,{[w]:E})}}return s}const $e=e=>Array.isArray(e)?e.map($e):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(r=>[r,$e(e[r])])):e,Br=e=>JSON.stringify($e(e)),_r=e=>JSON.stringify(Po(e));async function Tn(e,r,o,s,i,c,w,E="apply"){const b=jt(e),C=[],M=new Map,B=[],A=new Map,f=new Map,d=new Map,m=new Map,h=new Map,v=z=>(h.has(z)||h.set(z,w(z)),h.get(z)),x=z=>(d.has(z.id)||d.set(z.id,Re(z).then(O=>O.parts.bubbles)),d.get(z.id)),U=Br(c),q=!b.parts.css&&!b.parts.layout,$=ee(r.includes("css")&&b.parts.css||""),k=r.includes("css")&&ce(b)?ae(b.parts.css||""):null,G=["user","ai"].filter(z=>$.has(z==="ai"?"avatar:ai":"avatar:user")||!!(k!=null&&k.shared||k!=null&&k[z]));for(const z of o){const O=await _o(b,r,"character",z,s,E,!1),Q=i.find(H=>H.id===(z.bubbleStyle||s.chatDefaultBubbleStyle)),Z=$.has("bubbles")&&Q&&["user","ai"].some(H=>!G.includes(H)&&Q[H].avatarDecoration),tt=r.includes("bubbles")&&b.parts.bubbles||(Z?Vt.default:void 0);if(tt){let H=structuredClone(tt);const J=["user","ai"].filter(I=>!!H[I].avatarDecoration);if(Q&&["user","ai"].some(I=>!H[I].avatarDecoration&&Q[I].avatarDecoration)&&(H=qe(H,Q,G),m.has(Q.id)||m.set(Q.id,Re(H).then(I=>I.parts.bubbles)),H=await m.get(Q.id)),q&&J.length>0){const I=[Ke(s,z).chatChromeCustomCss,z.chromeCustomCss].filter(Boolean).join(`
`),g=ae(I),X=ee(I);if(J.some(dt=>X.has(dt==="ai"?"avatar:ai":"avatar:user")||!!(g.shared||g[dt]))){let dt=Ba(Ua(I),["bubbles",...J.map(it=>it==="user"?"avatar:user":"avatar:ai")]);for(const it of J)dt=Le(dt,it,"");O.character.chromeCustomCss=dt,O.character.chatDecorationCssIsolated=!0,O.character.chatSound=ue(z.chromeCustomCss,z.chatSound,s.chatChromeCustomCss,s.chatSound)||{src:"none"},O.character.chatSoundBound=!1}}const Y=_r(H);let S=A.get(Y);if(!S){for(const I of i)if(I.name===H.name)try{if(_r(await x(I))!==Y||Br(await v(I.id))!==U)continue;S=I;break}catch{}S||(S={...H,id:"decoration-"+crypto.randomUUID(),type:"custom"},E==="apply"&&(S=await fr(S)),C.push(S),M.set(S.id,c)),A.set(Y,S)}O.character.bubbleStyle=S.id}else if(!r.includes("bubbles")&&!$.has("bubbles")&&Q&&G.some(H=>!!Q[H].avatarDecoration)){const H=`${Q.id}:${G.join(",")}`;let J=f.get(H);if(!J){const Y=structuredClone(Q);for(const S of G)for(const I of to)delete Y[S][I];J={...Y,id:"decoration-"+crypto.randomUUID(),type:"custom"},E==="apply"&&(J=await fr(J)),f.set(H,J),C.push(J),M.set(J.id,Pa(await v(Q.id)))}O.character.bubbleStyle=J.id}B.push({character:z,changes:O})}return{prepared:B,bubbles:C,bubbleOrigins:M}}const Ve={},Fn=/\/\*\s*@sully-sound\b[^{}]*\{[^{}]*\}\s*\*\//gi,ao=e=>e.replace(Fn,""),Wa=e=>new RegExp(`/\\* sully-composer:${e} \\*/[\\s\\S]*?/\\* end-sully-composer:${e} \\*/`,"g"),Pr={collaboration:"协同工作（主题、头像样式与 CSS）",css:"白框 / 自定义样式",layout:"聊天布局",bubbles:"气泡预设",avatar:"头像框",background:"聊天背景",psyche:"心象",profile:"角色名片",sound:"聊天提示音",date:"见面界面",story:"剧情界面",schedule:"日程表",journal:"交换日记"},tr={css:"chatChromeCustomCss",background:"chatBackground",psyche:"chatPsyche",profile:"chatProfileAppearance",sound:"chatSound",story:"storyAppearance",schedule:"scheduleCardAppearance",journal:"journalAppearance"},Hn=new Set([...Object.values(tr),"chatBackgroundStyle"]),eo=e=>e.startsWith("chat")&&!Hn.has(e)||e==="acnhChatSync";function ro(e){var o,s;if((e==null?void 0:e.format)==="sullyos-chat-decoration")return e.parts||{};if((e==null?void 0:e.type)!=="sully_appearance_preset")return{};const r={};for(const[i,c]of Object.entries(tr))((o=e.theme)==null?void 0:o[c])!==void 0&&(r[i]=e.theme[c]);return(e.chatLayout||Object.keys(e.theme||{}).some(eo))&&(r.layout=!0),(s=e.chatThemes)!=null&&s.length&&(r.bubbles=e.chatThemes),r}function In(e){const r=e,o=ro(r),s=[];(r==null?void 0:r.type)==="sully_appearance_preset"&&(s.push({key:"theme",label:"桌面外观（主体）",required:!0}),Object.keys(r.customIcons||{}).length&&s.push({key:"icons",label:"桌面图标"}));const i=o.css||"";for(const c of Object.keys(Pr)){let w=o[c]!==void 0;if(c==="css"&&(w=!!ao(i).replace(Wa("avatar"),"").replace(Wa("background"),"").trim()),c==="avatar"&&(w=Wa("avatar").test(i)),c==="background"&&(w=w||Wa("background").test(i)),c==="sound"&&(w=w||!!Je(i)),!w)continue;let E=Pr[c];if(c==="bubbles"){const b=Array.isArray(o.bubbles)?o.bubbles:[o.bubbles];E+=`（${b.length} 套）：`+b.map(C=>C.name||"未命名气泡").join("、"),b.some(C=>{var M,B;return((M=C.user)==null?void 0:M.avatarDecoration)||((B=C.ai)==null?void 0:B.avatarDecoration)})&&(E+="（含气泡内嵌头像框）")}s.push({key:c,label:E})}return s}function Dr(e,r){if(r.css===!1)return["avatar","background"].filter(o=>r[o]!==!1).flatMap(o=>e.match(Wa(o))||[]).join(`
`);for(const o of["avatar","background"])r[o]===!1&&(e=e.replace(Wa(o),""));return r.sound===!1?ao(e):e}function Xa(e,r=Ve){const o=structuredClone(e),s=ro(o),i=Je(s.css);if((o==null?void 0:o.type)==="sully_appearance_preset"){if(r.icons===!1&&delete o.customIcons,r.layout===!1){delete o.chatLayout;for(const c of Object.keys(o.theme))eo(c)&&delete o.theme[c]}for(const[c,w]of Object.entries(tr))c!=="css"&&r[c]===!1&&delete o.theme[w];if(r.background===!1&&delete o.theme.chatBackgroundStyle,r.bubbles===!1&&(delete o.chatThemes,delete o.theme.chatDefaultBubbleStyle),typeof s.css=="string"){const c=Dr(s.css,r);c.trim()?o.theme.chatChromeCustomCss=c:delete o.theme.chatChromeCustomCss}r.css===!1&&r.sound!==!1&&i&&(o.theme.chatSound=i)}else if((o==null?void 0:o.format)==="sullyos-chat-decoration"){for(const c of Object.keys(o.parts))c!=="css"&&r[c]===!1&&delete o.parts[c];if(typeof s.css=="string"){const c=Dr(s.css,r);c.trim()?o.parts.css=c:delete o.parts.css}r.css===!1&&r.sound!==!1&&i&&o.parts.sound===void 0&&(o.parts.sound=i)}return o}function We({pack:e,selection:r,onChange:o}){const s=In(e);return s.length?t.jsxs("fieldset",{className:"beauty-share-contents",children:[t.jsx("legend",{children:"本次分享包含"}),t.jsx("p",{children:"作品包含以下内容，默认全部勾选。请取消不想分享的部分，本机原预设不变。"}),s.map(i=>t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",disabled:i.required,checked:r[i.key]!==!1,onChange:c=>o({...r,[i.key]:c.target.checked})}),"包含",i.label,i.key==="sound"?"（会影响接收者的消息提示音）":""]},i.key)),t.jsx("small",{children:"手写 CSS 中未独立保存的效果，随「白框 / 自定义样式」一起分享；气泡内嵌头像框随该气泡一起分享。"})]}):null}function Gn({token:e}){const[r,o]=n.useState({offset:0}),[s,i]=n.useState(null),[c,w]=n.useState(!0),[E,b]=n.useState("");return n.useEffect(()=>{let C=!0;return w(!0),b(""),ta(`/repo-inbox?offset=${r.offset}`,{token:e}).then(M=>{C&&(i(M),Ie("success"))}).catch(M=>{C&&(i(null),b(M instanceof Error?M.message:"收件箱拉取失败，请重试"),Ie("failure"))}).finally(()=>{C&&w(!1)}),()=>{C=!1}},[e,r]),t.jsxs("section",{"aria-label":"作者收件箱","aria-busy":c,children:[t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{disabled:c,onClick:()=>o({offset:0}),children:c?"正在拉取…":"刷新收件箱"}),s&&t.jsxs("span",{className:"beauty-list-count",children:["共 ",s.total," 份 Repo"]})]}),E&&t.jsx("p",{role:"alert",className:"beauty-share-error",children:E}),(s==null?void 0:s.total)===0&&t.jsx("p",{className:"beauty-empty",children:"还没有收到 Repo。读者给你作品的小纸条会在管理员审核通过后出现在这里。"}),s==null?void 0:s.repos.map(C=>t.jsxs("article",{className:"beauty-inbox-letter",children:[t.jsx("strong",{children:C.workName}),t.jsx("p",{className:"beauty-share-message",children:C.message}),t.jsxs("footer",{children:[C.signature," · ",new Date(C.writtenAt).toLocaleString()]})]},C.id)),s&&s.total>s.pageSize&&t.jsxs("div",{className:"beauty-pagination","aria-label":"收件箱分页",children:[t.jsx("button",{disabled:c||!s.offset,onClick:()=>o({offset:Math.max(0,s.offset-s.pageSize)}),children:"上一页"}),t.jsxs("span",{children:["第 ",Math.floor(s.offset/s.pageSize)+1," / ",Math.ceil(s.total/s.pageSize)," 页"]}),t.jsx("button",{disabled:c||s.nextOffset===null,onClick:()=>{s.nextOffset!==null&&o({offset:s.nextOffset})},children:"下一页"})]})]})}const oo=(e,r)=>"beauty_binding_"+e+"_"+r;function Ue(e){return Array.isArray(e)?e.map(Ue):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().filter(r=>e[r]!==void 0).map(r=>[r,Ue(e[r])])):e}async function Pe(e,r){const o=Ja(e,r),{exportedAt:s,createdAt:i,id:c,...w}=o,E=new TextEncoder().encode(JSON.stringify(Ue(w)));return[...new Uint8Array(await crypto.subtle.digest("SHA-256",E))].map(b=>b.toString(16).padStart(2,"0")).join("")}async function no(e,r){const o=await At.getAsset(oo(e,r));return o?JSON.parse(o):null}async function Qe(e,r,o){await At.saveAsset(oo(e,r),JSON.stringify(o))}function so({sources:e,source:r,file:o,kind:s,onSource:i,onFile:c,allowFile:w=!0,onPreview:E}){const b=n.useRef(null),C=n.useRef(null),[M,B]=n.useState("all"),[A,f]=n.useState(""),[d,m]=n.useState(0),h=g=>g.categories||[g.kind==="appearance"||!g.kind&&s==="appearance"?"appearance":"chat"],v=Va.filter(([g])=>g==="all"||e.some(X=>h(X).includes(g))),x=e.filter(g=>(M==="all"||h(g).includes(M))&&g.name.toLocaleLowerCase().includes(A.trim().toLocaleLowerCase())),U=Math.max(1,Math.ceil(x.length/12)),q=Math.min(d,U-1),$=()=>{var g,X;(g=b.current)==null||g.close(),(X=C.current)==null||X.focus()};qa(()=>{var g;return(g=b.current)!=null&&g.open?($(),!0):!1},60);const k=g=>{i(g),$()},[G,z]=n.useState(null),[O,Q]=n.useState(""),[Z,tt]=n.useState(!1),H=e.find(g=>g.id===r),J=n.useRef(H==null?void 0:H.read);J.current=H==null?void 0:H.read;const Y=n.useRef(E);Y.current=E;const[S,I]=n.useState(0);return n.useEffect(()=>{var it;let g=!0;if(z(null),Q(""),(it=Y.current)==null||it.call(Y,null),r==="file"&&!o||r!=="file"&&!J.current){tt(!1);return}tt(!0);const X=J.current;return(r==="file"?Vr(o,s):Promise.resolve().then(()=>X())).then(Ot=>{var T;if(g){const N=Ja(Ot,s);z(N),(T=Y.current)==null||T.call(Y,N)}}).catch(Ot=>{g&&Q(Ot instanceof Error?Ot.message:"预览读取失败")}).finally(()=>{g&&tt(!1)}),()=>{g=!1}},[r,o,s,H==null?void 0:H.id,H==null?void 0:H.revision,S]),t.jsxs("section",{children:[t.jsxs("div",{className:"beauty-preset-source",children:[t.jsx("span",{children:"分享的作品"}),t.jsxs("button",{ref:C,type:"button",onClick:()=>{var g;return(g=b.current)==null?void 0:g.showModal()},children:[t.jsx("span",{children:(H==null?void 0:H.name)||"选择已保存的预设"}),t.jsx("span",{"aria-hidden":"true",children:"›"})]}),w&&t.jsx("button",{type:"button",onClick:()=>i("file"),children:"上传预设文件"})]}),t.jsxs("dialog",{ref:b,className:"beauty-preset-dialog","aria-labelledby":"beauty-preset-dialog-title",onCancel:g=>{g.preventDefault(),$()},children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("h2",{id:"beauty-preset-dialog-title",children:"选择预设"}),t.jsx("p",{children:"从本机收藏中选一份作品"})]}),t.jsx("button",{className:"beauty-preset-close",type:"button","aria-label":"关闭预设选择",onClick:$,children:t.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),t.jsx("input",{className:"beauty-preset-search",autoFocus:!0,type:"search","aria-label":"搜索已保存的预设",placeholder:"搜索预设名称",value:A,onChange:g=>{f(g.target.value),m(0)}}),t.jsx("nav",{"aria-label":"预设分类",children:v.map(([g,X])=>t.jsx("button",{type:"button","aria-pressed":M===g,onClick:()=>{B(g),m(0)},children:X},g))}),t.jsxs("div",{className:"beauty-preset-results",children:[t.jsxs("p",{className:"beauty-preset-count",children:["共 ",x.length," 份预设 · 选择后查看完整预览"]}),x.slice(q*12,q*12+12).map(g=>t.jsxs("button",{type:"button",className:"beauty-preset-row",onClick:()=>k(g.id),children:[t.jsx("span",{className:"beauty-preset-symbol","aria-hidden":"true",children:h(g).includes("appearance")?"◈":"◇"}),t.jsxs("span",{children:[t.jsx("strong",{children:g.name}),t.jsx("small",{children:h(g).filter(X=>X!=="chat"||h(g).length===1).map(X=>{var dt;return(dt=Va.find(([it])=>it===X))==null?void 0:dt[1]}).filter(Boolean).join(" · ")})]}),t.jsx("span",{className:"beauty-preset-select",children:g.id===r?"已选":"选择"})]},g.id)),!x.length&&t.jsx("p",{className:"beauty-preset-empty",children:A?"没有找到这个名字，试试其他关键词。":"这里还没有保存的预设。"})]}),t.jsxs("footer",{children:[t.jsx("button",{type:"button",disabled:q===0,onClick:()=>m(q-1),children:"上一页"}),t.jsxs("span",{"aria-live":"polite",children:[q+1," / ",U]}),t.jsx("button",{type:"button",disabled:q+1>=U,onClick:()=>m(q+1),children:"下一页"})]})]}),r==="file"&&t.jsxs("label",{children:["预设文件（JSON / ZIP / PNG）",t.jsx("input",{type:"file",accept:".json,.zip,.png",onChange:g=>{var X;return c(((X=g.target.files)==null?void 0:X[0])||null)}})]}),H&&t.jsx("button",{type:"button",disabled:Z,onClick:()=>I(g=>g+1),children:"刷新预览"}),Z&&t.jsx("p",{role:"status",children:"正在载入预设预览…"}),O&&t.jsx("p",{role:"alert",children:O}),!!G&&t.jsx(ba,{data:G})]})}const Rr=256*1024;function Ze(e){if(typeof e!="string"||e.length>Rr*1.4)throw Error("装扮库封面最多 256 KB");const r=/^data:image\/(png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(e);if(!r)throw Error("请生成 PNG 或 WebP 装扮库封面");let o;try{o=atob(r[2])}catch{throw Error("封面数据无效")}if(o.length>Rr||(r[1]==="png"?!o.startsWith(`PNG\r

`):!(o.startsWith("RIFF")&&o.slice(8,12)==="WEBP")))throw Error("封面数据无效");return e}function y2(e){if(!br(e)||e.version!==1||!Number.isFinite(e.generatedAt)||!Array.isArray(e.entries)||e.entries.length>1e4)throw Error("装扮库目录格式无效");const r=new Set,o=e.entries.map(s=>{if(!br(s)||!/^S-[A-F0-9]{12}$/.test(s.code)||!/^[a-f0-9]{32}$/.test(s.revision)||!/^[a-f0-9]{64}$/.test(s.sha256)||!["appearance","chat-decoration"].includes(s.kind)||!Number.isInteger(s.bytes)||s.bytes<=0||s.bytes>20*1024*1024||!Array.isArray(s.categories)||s.categories.some(w=>typeof w!="string"))throw Error("装扮库条目无效");const i=Hr(s.metadata);if(!i.allowPublicListing||r.has(s.code))throw Error("装扮库条目无效");r.add(s.code);const c=`items/${s.code}/${s.revision}`;if(s.file!==c+".json"||![c+".png",c+".webp"].includes(s.cover))throw Error("装扮库资源地址无效");return{code:s.code,revision:s.revision,sha256:s.sha256,bytes:s.bytes,kind:s.kind,metadata:i,categories:s.categories,cover:s.cover,file:s.file}});return{version:1,generatedAt:e.generatedAt,entries:o}}function C2(e,r=Math.random){const o=[...e];for(let s=o.length-1;s>0;s--){const i=Math.floor(r()*(s+1));[o[s],o[i]]=[o[i],o[s]]}return o}function lo(e,r,o){if(!r||!o)throw Error("封面图片尺寸无效");const s=Math.min(1,360/r,600/o),i=document.createElement("canvas");i.width=Math.max(1,Math.round(r*s)),i.height=Math.max(1,Math.round(o*s));const c=i.getContext("2d");if(!c)throw Error("当前设备无法生成封面");return c.drawImage(e,0,0,i.width,i.height),Ze(i.toDataURL("image/webp",.75))}async function qn(e){if(!["image/png","image/jpeg","image/webp"].includes(e.type))throw Error("请选择 PNG、JPG 或 WebP 预览截图");if(e.size>10*1024*1024)throw Error("预览截图最多 10 MB，请先裁剪或缩小");const r=URL.createObjectURL(e),o=new AbortController,s=setTimeout(()=>o.abort(Error("封面图片读取超时，请换一张截图")),15e3);try{const i=new Image;if(i.src=r,await nn(i.decode(),o.signal),i.naturalWidth*i.naturalHeight>4e7)throw Error("预览截图尺寸过大，请先裁剪或缩小");return lo(i,i.naturalWidth,i.naturalHeight)}finally{clearTimeout(s),URL.revokeObjectURL(r)}}function Lr({pack:e,cover:r,onCover:o}){const s=n.useRef(e);s.current=e;const i=n.useRef(!0);n.useEffect(()=>(i.current=!0,()=>{i.current=!1}),[]);const c=n.useRef(null),w=n.useRef(null),[E,b]=n.useState(!1),[C,M]=n.useState("");return t.jsxs("div",{className:"beauty-catalog-consent",children:[t.jsx("p",{children:"审核通过后，作品、署名、联系说明、留言及预览素材会在装扮库公开，可被下载。取消公开后缓存可能短暂保留，已下载的副本无法收回。"}),t.jsx(ba,{ref:c,data:e}),t.jsx("button",{type:"button",disabled:E,onClick:async()=>{const B=e;b(!0),M(""),o("");try{if(!c.current)throw Error("请等待预览载入");const A=await c.current.capture();i.current&&s.current===B&&o(lo(A,A.width,A.height))}catch(A){M(A instanceof Error?A.message:"封面生成失败，请重试")}finally{b(!1)}},children:E?"正在生成封面…":r?"重新生成封面":"生成装扮库封面"}),t.jsx("p",{children:"图床限制导致生成失败时，可截取上方示例预览，再上传为封面。请只保留作品预览，不要包含真实聊天或个人信息；封面将随作品一起审核。"}),t.jsx("input",{ref:w,type:"file",accept:"image/png,image/jpeg,image/webp",hidden:!0,onChange:async B=>{var d;const A=(d=B.target.files)==null?void 0:d[0];if(B.target.value="",!A||E)return;const f=e;b(!0),M(""),o("");try{const m=await qn(A);i.current&&s.current===f&&o(m)}catch(m){M(m instanceof Error?m.message:"截图读取失败，请换一张图片")}finally{b(!1)}}}),t.jsx("button",{type:"button",disabled:E,onClick:()=>{var B;return(B=w.current)==null?void 0:B.click()},children:"上传预览截图"}),r&&t.jsxs("div",{children:[t.jsx("img",{src:r,alt:"即将公开的装扮库封面",style:{maxWidth:120,maxHeight:200,objectFit:"contain"}}),t.jsx("p",{children:"封面已就绪，将随作品一起审核。"})]}),C&&t.jsx("p",{role:"alert",children:C})]})}function $n({items:e,session:r,onClose:o,onDone:s}){const i=e.length===1,c=e[0].metadata,[w,E]=n.useState(i?String(c.allowRemix):"keep"),[b,C]=n.useState(i?String(c.allowRedistribute):"keep"),[M,B]=n.useState(i?c.bugFeedback:"keep"),[A,f]=n.useState(i),[d,m]=n.useState(i?c.message:""),[h,v]=n.useState({}),[x,U]=n.useState(!1),[q,$]=n.useState(""),k=n.useRef(null),G=n.useRef(!1);n.useEffect(()=>{var O;return(O=k.current)==null||O.showModal(),()=>{var Q;return(Q=k.current)==null?void 0:Q.close()}},[]);const z=e.every(O=>{var Q;return(Q=h[O.id])==null?void 0:Q.ok});return Qa.createPortal(t.jsxs("dialog",{ref:k,className:"beauty-confirm-dialog beauty-terms-editor","aria-label":"修改使用协议",onCancel:O=>{O.preventDefault(),G.current||o()},children:[t.jsx("h3",{children:i?"修改使用协议":`批量修改协议 · ${e.length} 份`}),t.jsxs("div",{className:"beauty-confirm-body",children:[t.jsx("p",{children:"沿用各作品已审核的文件和分享码，只修改下方约定。新协议仍需人工审核，通常 1–2 天；通过前继续使用旧协议。"}),t.jsxs("fieldset",{disabled:x||Object.keys(h).length>0,children:[t.jsxs("label",{children:["二改许可",t.jsxs("select",{value:w,onChange:O=>E(O.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"true",children:"允许二改"}),t.jsx("option",{value:"false",children:"禁止二改"})]})]}),t.jsxs("label",{children:["二次传播",t.jsxs("select",{value:b,onChange:O=>C(O.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"true",children:"允许二次传播"}),t.jsx("option",{value:"false",children:"禁止二次传播"})]})]}),t.jsxs("label",{children:["Bug 反馈",t.jsxs("select",{value:M,onChange:O=>B(O.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"welcome",children:"欢迎反馈"}),t.jsx("option",{value:"self-fix",children:"请自行修复处理"})]})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:A,onChange:O=>f(O.target.checked)}),i?"修改作者留言 / 补充约定":"统一替换作者留言 / 补充约定"]}),A&&t.jsx("textarea",{"aria-label":"作者留言与补充约定",rows:4,maxLength:2e3,value:d,onChange:O=>m(O.target.value)})]}),t.jsx("p",{children:"公开展示授权保持各作品原设置。已领取的用户需要检查更新并确认新协议，本机旧副本不会被远程改写。"}),t.jsx("ul",{children:e.map(O=>t.jsxs("li",{children:[O.metadata.name,h[O.id]&&t.jsxs("span",{role:"status",children:[" · ",h[O.id].message]})]},O.id))}),q&&t.jsx("p",{role:"alert",children:q})]}),t.jsxs("footer",{children:[t.jsx("button",{disabled:x,onClick:o,children:z?"完成":"关闭"}),t.jsx("button",{disabled:x||z,onClick:async()=>{var Q;if(G.current)return;const O={};if(w!=="keep"&&(O.allowRemix=w==="true"),b!=="keep"&&(O.allowRedistribute=b==="true"),M!=="keep"&&(O.bugFeedback=M),A&&(O.message=d),!Object.keys(O).length){$("请至少选择一项需要修改的约定");return}G.current=!0,U(!0),$("");try{for(const Z of e)if(!((Q=h[Z.id])!=null&&Q.ok))try{const tt=await ta(`/submissions/${Z.id}/terms`,{method:"POST",token:r.token,body:{terms:O,expectedRevision:Z.latestRevision}});let H=!1;if(!tt.unchanged)try{const J=await no(r.authorCode,Z.id);(J==null?void 0:J.revision)===Z.latestRevision&&Z.latestRevision===Z.publishedRevision&&await Qe(r.authorCode,Z.id,{...J,revision:tt.revision})}catch{H=!0}v(J=>({...J,[Z.id]:{ok:!0,message:tt.unchanged?"协议未变化，无需提交":H?"已送审；本机关联更新失败，请勿重复提交":"已送交人工审核"}}))}catch(tt){v(H=>({...H,[Z.id]:{ok:!1,message:tt instanceof Error?tt.message:"提交失败，可重试"}}))}try{await s()}catch{$("提交结果已列出，列表刷新失败，请稍后手动刷新。")}}finally{G.current=!1,U(!1)}},children:x?"正在提交…":z?"已处理":Object.keys(h).length?"重试未成功的作品":"提交协议修改"})]})]}),document.body)}const io="sully-beauty-author-defaults-v1";function Or(){let e={};try{e=JSON.parse(localStorage.getItem(io)||"{}")}catch{}return{name:"",allowPublicListing:!1,credit:typeof e.credit=="string"?e.credit:"",platforms:Array.isArray(e.platforms)?e.platforms.filter(r=>Ir.includes(r)):[],contact:e.contact||"",allowRemix:e.allowRemix===!0,allowRedistribute:e.allowRedistribute===!0,exportVersion:Ka,bugFeedback:e.bugFeedback==="self-fix"?"self-fix":"welcome",message:e.message||""}}function Vn({metadata:e}){return t.jsxs("div",{className:"beauty-share-terms",children:[t.jsx("strong",{children:e.name}),t.jsxs("p",{children:["署名：",e.credit]}),t.jsxs("p",{children:["Repo 平台：",e.platforms.join("、"),e.contact&&` · ${e.contact}`]}),t.jsxs("p",{children:[e.allowRemix?"允许二改":"不允许二改"," · ",e.allowRedistribute?"允许二次传播":"不允许二次传播"]}),t.jsxs("p",{children:["导出版本：",e.exportVersion]}),t.jsx("p",{children:e.bugFeedback==="welcome"?"欢迎反馈 Bug":"Bug 请自行修复处理"}),e.message&&t.jsx("p",{className:"beauty-share-message",children:e.message})]})}function Tr({kind:e,sources:r,onReceive:o,onBusyChange:s,defaultOpen:i=!1,initialTab:c="receive",receivedMessage:w,embedded:E=!1,unified:b=!1,onOpenReceiver:C,surface:M,initialSource:B}){var ft,ya;const[A,f]=n.useState(i),[d,m]=n.useState(c),[h,v]=n.useState(Do),[x,U]=n.useState(we),[q,$]=n.useState(!!x),[k,G]=n.useState(""),[z,O]=n.useState(!!x),[Q,Z]=n.useState((x==null?void 0:x.authorCode)||""),[tt,H]=n.useState((x==null?void 0:x.password)||""),[J,Y]=n.useState(""),[S,I]=n.useState(!1),[g,X]=n.useState(!1),[dt,it]=n.useState(""),[Ot,T]=n.useState(""),[N,Zt]=n.useState(()=>{var l,L;return{...Or(),name:((l=r.find(at=>at.id===B))==null?void 0:l.name)||((L=r[0])==null?void 0:L.name)||""}}),[st,et]=n.useState(B||((ft=r[0])==null?void 0:ft.id)||"file"),[va,ma]=n.useState(e),wa=b?((ya=r.find(l=>l.id===st))==null?void 0:ya.kind)||va:e,[yt,ka]=n.useState(null),[Bt,nt]=n.useState(null),[Et,Mt]=n.useState([]),[Ct,na]=n.useState([]),[It,j]=n.useState(null),[Yt,Da]=n.useState(!1),[Nt,sa]=n.useState({offset:0,total:0,pageSize:12,nextOffset:null}),[Wt,Ra]=n.useState("all"),[Kt,ja]=n.useState(""),[$a,la]=n.useState(""),[St,_t]=n.useState(null),[La,ia]=n.useState(null),[Oa,ct]=n.useState(""),[gt,xa]=n.useState(null),[Ea,Sa]=n.useState(!1),[ga,ht]=n.useState(null),[mt,aa]=n.useState(null),[V,p]=n.useState(null),y=n.useMemo(()=>V?Xa(V.pack,V.selection):null,[V]),vt=n.useMemo(()=>St?Xa(St.pack,St.selection):null,[St]);qa(()=>{if(g||S)return!0;if(La)ia(null);else if(St)_t(null);else if(It)j(null);else if(V)p(null);else if(Bt)nt(null);else if(ga)ht(null);else return!1;return!0},30,A);const[wt,xt]=n.useState(""),[W,Rt]=n.useState("");n.useEffect(()=>xt(""),[V]),n.useEffect(()=>Rt(""),[St]);const kt=n.useRef(null);n.useEffect(()=>{var l,L,at;d==="submit"&&V&&((L=(l=kt.current)==null?void 0:l.scrollIntoView)==null||L.call(l,{block:"start"}),(at=kt.current)==null||at.focus({preventScroll:!0}))},[V,d]);const Aa=()=>{var L;if(!mt)return;const l=((L=r.find(at=>at.id===st))==null?void 0:L.name)||(yt==null?void 0:yt.name)||"我的美化";p({pack:structuredClone(mt),kind:wa,name:l,source:st,selection:{...Ve}}),it(""),T("")},_=(l,L)=>Zt(at=>({...at,[l]:L})),R=async l=>{X(!0),s==null||s(!0),it(""),T("");try{await l()}catch(L){it(L instanceof Error?L.message:"操作失败，请重试")}finally{X(!1),s==null||s(!1)}},F=async(l=h,L=Nt.offset,at=Wt,Gt=$a)=>{if(!l)return;const Dt=await ta(`/submissions?offset=${L}&status=${at}&q=${encodeURIComponent(Gt)}`,{token:l.token});Mt(Dt.submissions),sa(Dt),Da(!0),ia(null)},rt=()=>R(async()=>{if(mr(tt),!z&&tt!==J)throw Error("两次输入的密码不一致");const l=await ta(z?"/auth/login":"/auth/register",{method:"POST",body:z?{authorCode:Q,password:tt}:{password:tt}});q?xr(l.authorCode,tt):ke(),U(we()),je(l),v(l),H(""),Y(""),I(!z),await F(l,0)}),Pt=()=>R(async()=>{var ca;if(!h||S)throw Error("请先保存作者码和密码");if(!V)throw Error("请先确认要分享的作品");const l=Hr({...N,exportVersion:Ka}),L=r.find(ea=>ea.id===V.source);V.source!=="file"&&await((ca=L==null?void 0:L.beforeSubmit)==null?void 0:ca.call(L));const at=Ja(y,V.kind);if(!await vr(at))return;const Gt=await Pe(at,V.kind),Dt=await ta(Bt?`/submissions/${Bt.id}`:"/submissions",{method:"POST",token:h.token,body:{metadata:l,package:at,...l.allowPublicListing?{catalogCover:Ze(wt)}:{},...Bt?{expectedRevision:Bt.latestRevision}:{}}});if(L!=null&&L.bindingId&&(Dt!=null&&Dt.id))try{await Qe(h.authorCode,Dt.id,{sourceId:L.bindingId,kind:V.kind,fingerprint:Gt,revision:Dt.revision,selection:V.selection})}catch{it("投稿已成功，但本机关联未保存。请在我的提交中手动选择作品更新。")}zt("submit",Bt?"revision":"new"),localStorage.setItem(io,JSON.stringify({...l,name:""})),Zt(ea=>({...ea,allowPublicListing:!1})),nt(null),p(null),m("mine"),Ra("all"),ja(""),la(""),T("作品已送达，感谢你的分享。人工审核通常需要 1–2 天，通过后就能把专属美化码带给大家了。"),await F(h,0,"all","")}),pt=l=>R(async()=>{var ea;if(!h||l.pendingRevision)throw Error("请等待当前版本审核完成");const L=await no(h.authorCode,l.id),at=L&&r.find(xe=>xe.bindingId===L.sourceId&&xe.kind===L.kind);if(!L||!at)throw Error("本机没有关联的原始装扮，请用「选择文件更新」重新选择并关联作品。");if(L.revision!==l.latestRevision)throw Error("此作品已在其他地方更新，请用「选择文件更新」确认并重新关联。");await((ea=at.beforeSubmit)==null?void 0:ea.call(at));const Gt=Ja(await(at.readCurrent||at.read)(),l.kind),Dt=L.selection||{...Ve};if(await Pe(Xa(Gt,Dt),l.kind)===L.fingerprint){T("原始装扮没有变化，无需重复提交。");return}_t({item:l,source:at,pack:structuredClone(Gt),selection:Dt})});return n.useEffect(()=>{A&&h&&M!=="receive"&&R(()=>F(h,0))},[A]),t.jsxs("section",{className:"beauty-share-panel",children:[!E&&t.jsxs("button",{type:"button",className:"beauty-share-heading",disabled:g,"aria-expanded":A,onClick:()=>f(l=>!l),children:["美化分享码 ",t.jsx("span",{children:A?"收起":"导出 / 领取 / 我的提交"})]}),A&&t.jsxs(t.Fragment,{children:[M!=="receive"&&t.jsxs("nav",{"aria-label":"美化分享",children:[M!=="author"&&t.jsx("button",{disabled:g,"aria-pressed":d==="receive",onClick:()=>C?C():m("receive"),children:"用码领取"}),t.jsx("button",{disabled:g,"aria-pressed":d==="submit",onClick:()=>m("submit"),children:"投稿获取分享码"}),t.jsx("button",{disabled:g,"aria-pressed":d==="mine",onClick:()=>{m("mine"),R(()=>F())},children:"我的提交"}),t.jsx("button",{disabled:g,"aria-pressed":d==="inbox",onClick:()=>{d!=="inbox"&&(it(""),T(""),m("inbox"),h||O(!0),Ie("open"))},children:"作者收件箱"})]}),dt&&t.jsx("p",{role:"alert",className:"beauty-share-error",children:dt}),Ot&&t.jsx("p",{role:"status",children:Ot}),t.jsxs("fieldset",{disabled:g,children:[d==="submit"&&t.jsxs("div",{className:"beauty-submit-flow",ref:kt,tabIndex:-1,children:[t.jsxs("ol",{className:"beauty-submit-steps","aria-label":"投稿进度",children:[t.jsxs("li",{"aria-current":V?void 0:"step",children:[t.jsx("span",{children:V?"✓":"01"}),"确认作品"]}),t.jsxs("li",{"aria-current":V?"step":void 0,children:[t.jsx("span",{children:"02"}),"署名与规范"]})]}),t.jsxs("div",{className:"beauty-submit-intro",children:[t.jsx("small",{children:Bt?"更新作品":"分享你的创作"}),t.jsx("h3",{children:V?"为这份美化，留下你的名字":`先看看，是这份${wa==="appearance"?"桌面主题":"美化作品"}吗？`}),t.jsx("p",{children:V?"写好署名与使用规范，让收到它的人知道如何珍惜。":"确认预览和作品名称，再把它送到大家手中。"})]}),V?t.jsxs("div",{className:"beauty-confirmed-work",children:[t.jsxs("div",{children:[t.jsxs("small",{children:["已确认 · ",V.kind==="appearance"?"桌面主题":"美化作品"]}),t.jsx("strong",{children:V.name})]}),t.jsx("button",{onClick:()=>{p(null),aa(null)},children:"重新选择"}),t.jsx(We,{pack:V.pack,selection:V.selection,onChange:l=>p({...V,selection:l})}),t.jsxs("details",{children:[t.jsx("summary",{children:"再看一眼预览"}),t.jsx(ba,{data:y})]})]}):t.jsxs(t.Fragment,{children:[b&&st==="file"&&t.jsxs("label",{children:["投稿文件类型",t.jsxs("select",{value:va,onChange:l=>ma(l.target.value),children:[t.jsx("option",{value:"appearance",children:"桌面主题"}),t.jsx("option",{value:"chat-decoration",children:"聊天 / App 美化"})]})]}),t.jsx(so,{kind:wa,sources:r,source:st,file:yt,onPreview:aa,onFile:ka,onSource:l=>{et(l),aa(null);const L=r.find(at=>at.id===l);L&&!Bt&&_("name",L.name)}}),t.jsxs("div",{className:"beauty-submit-next",children:[t.jsx("p",{children:"这一步只确认作品，还不会上传。"}),t.jsxs("button",{className:"beauty-submit-primary",disabled:!mt,onClick:Aa,children:["就是这份，继续 ",t.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]})]}),d==="receive"?t.jsxs(t.Fragment,{children:[b&&t.jsx("p",{children:"桌面主题、气泡、头像框、白框等美化码都在这里领取，自动识别，无需选择分类。"}),t.jsxs("label",{children:["美化码",t.jsx("input",{value:Oa,maxLength:20,placeholder:"S-…",autoCapitalize:"characters",onChange:l=>{ct(l.target.value),xa(null),Sa(!1),ht(null)}})]}),t.jsx("button",{onClick:()=>R(async()=>{const l=Oa.trim().toUpperCase();if(!/^S-[A-F0-9]{12}$/.test(l))throw Error("请输入完整的美化码（S- 开头）");xa(null),Sa(!1),ht(null);const L=await ta(`/shares/${l}`);if(!b&&L.kind!==e)throw Error(e==="appearance"?"这是聊天装扮，请到外观 App 的统一用码领取入口领取":"这是桌面主题，请到外观 App 的统一用码领取入口领取");xa(L)}),children:"查看说明"}),gt&&t.jsxs(t.Fragment,{children:[t.jsx(Vn,{metadata:gt.metadata}),ga?t.jsx(ba,{data:ga}):t.jsx("button",{onClick:()=>R(async()=>{ht(await Oe(gt,b?gt.kind:e))}),children:"预览效果"}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:Ea,onChange:l=>Sa(l.target.checked)}),"我已阅读作者的使用规范"]}),t.jsx("button",{disabled:!Ea,onClick:()=>R(async()=>{const l=await Oe(gt,b?gt.kind:e);await o(l,gt),zt("import","code"),T(w||(e==="appearance"?"已存入外观预设，可在预设列表中选择应用。":"已载入，请在装扮确认区选择需要应用的部分。"))}),children:"领取并载入预设"})]})]}):(d!=="submit"||V)&&t.jsx(t.Fragment,{children:h?t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["作者码：",t.jsx("strong",{className:"beauty-share-code",children:h.authorCode})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{onClick:()=>R(async()=>{await gr({content:`糯米机美化作者码：${h.authorCode}
请另行妥善保存您设置的密码。恢复身份需要作者码和密码；本文件不是美化分享码。`,fileName:"糯米机-作者码.txt",mimeType:"text/plain"})}),children:"保存作者码"}),t.jsx("button",{onClick:()=>R(async()=>{await ta("/auth/logout",{method:"POST",token:h.token}),je(null),ke(),U(null),$(!1),H(""),Z(""),v(null),d==="inbox"&&O(!0),Mt([]),Da(!1),I(!1)}),children:"退出登录"})]}),t.jsxs("details",{className:"beauty-author-backup",children:[t.jsx("summary",{children:"作者身份与搬家"}),(x==null?void 0:x.authorCode)===h.authorCode?t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"已记住作者身份。个人完整备份会携带作者码和密码，导入后可直接登录，原投稿绑定也会保留。"}),t.jsx("button",{onClick:()=>{ke(),U(null),$(!1)},children:"不再随备份保存身份"})]}):t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"首次开启请验证一次密码。仅写入本机及个人完整备份，不会出现在美化分享文件里。"}),t.jsxs("label",{children:["验证作者密码",t.jsx("input",{type:"password",maxLength:128,autoComplete:"current-password",value:k,onChange:l=>G(l.target.value)})]}),t.jsx("button",{onClick:()=>R(async()=>{mr(k);const l=await ta("/auth/login",{method:"POST",body:{authorCode:h.authorCode,password:k}});xr(l.authorCode,k),je(l),v(l),U(we()),G(""),T("已开启作者身份搬家")}),children:"验证并记住身份"})]})]}),S&&t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:!1,onChange:()=>I(!1)}),"我已妥善保存作者码和密码（清缓存或换设备后需要使用）"]}),d==="inbox"?t.jsx(Gn,{token:h.token},h.token):d==="submit"?t.jsxs(t.Fragment,{children:[Bt&&t.jsxs(t.Fragment,{children:[t.jsxs("h3",{children:["更新：",Bt.metadata.name]}),t.jsx("button",{onClick:()=>{nt(null),p(null),aa(null),Zt(Or())},children:"取消更新，改为新投稿"})]}),t.jsxs("label",{children:["美化名",t.jsx("input",{value:N.name,maxLength:80,onChange:l=>_("name",l.target.value)})]}),t.jsxs("label",{children:["署名",t.jsx("input",{value:N.credit,maxLength:60,onChange:l=>_("credit",l.target.value)})]}),t.jsx("p",{children:"发放平台（可多选，方便使用者找到作者 Repo）"}),Ir.map(l=>t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:N.platforms.includes(l),onChange:L=>_("platforms",L.target.checked?[...N.platforms,l]:N.platforms.filter(at=>at!==l))}),l]},l)),t.jsxs("label",{children:["如何找到你（选填）",t.jsx("input",{value:N.contact,maxLength:160,placeholder:"如群昵称或 DC 用户名",onChange:l=>_("contact",l.target.value)})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:N.allowRemix,onChange:l=>_("allowRemix",l.target.checked)}),"允许二改"]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:N.allowRedistribute,onChange:l=>_("allowRedistribute",l.target.checked)}),"允许二次传播"]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:N.allowPublicListing===!0,onChange:l=>_("allowPublicListing",l.target.checked)}),"允许在装扮库公开展示（选填）"]}),N.allowPublicListing&&V&&t.jsx(Lr,{pack:y,cover:wt,onCover:xt},V.source),t.jsxs("p",{children:["糯米机版本：",Ka,"（当前导出版本）"]}),t.jsxs("label",{children:["Bug 反馈",t.jsxs("select",{value:N.bugFeedback,onChange:l=>_("bugFeedback",l.target.value),children:[t.jsx("option",{value:"welcome",children:"欢迎反馈"}),t.jsx("option",{value:"self-fix",children:"Bug 请自行修复处理"})]})]}),t.jsxs("label",{children:["作者留言",t.jsx("textarea",{rows:4,value:N.message,maxLength:2e3,onChange:l=>_("message",l.target.value)})]}),t.jsxs("div",{className:"beauty-submit-next",children:[t.jsxs("p",{children:["人工审核通常需要 1–2 天，审核前仅你和管理员可见。",Bt?"通过后才会替换原分享码的内容。":"通过后获得专属分享码。","文件最多 20 MB。"]}),t.jsxs("button",{className:"beauty-submit-primary",disabled:S,onClick:Pt,children:["送交审核 ",t.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"beauty-list-tools",children:[t.jsxs("label",{children:["提交状态",t.jsxs("select",{value:Wt,onChange:l=>{Ra(l.target.value),R(()=>F(h,0,l.target.value))},children:[t.jsx("option",{value:"all",children:"全部"}),t.jsx("option",{value:"pending",children:"人工审核中"}),t.jsx("option",{value:"approved",children:"已通过"}),t.jsx("option",{value:"rejected",children:"已退回"})]})]}),t.jsxs("label",{children:["查找作品",t.jsx("input",{value:Kt,maxLength:80,placeholder:"名称或美化码",onChange:l=>ja(l.target.value),onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),la(Kt),R(()=>F(h,0,Wt,Kt)))}})]})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{onClick:()=>{la(Kt),R(()=>F(h,0,Wt,Kt))},children:"查找"}),t.jsx("button",{onClick:()=>R(()=>F()),children:"刷新状态"}),t.jsxs("span",{className:"beauty-list-count",children:["共 ",Nt.total," 份作品"]})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{disabled:!Et.some(l=>l.shareCode&&!l.pendingRevision),onClick:()=>na(l=>[...l,...Et.filter(L=>L.shareCode&&!L.pendingRevision&&!l.some(at=>at.id===L.id))]),children:"选择本页可修改的作品"}),t.jsxs("button",{disabled:!Ct.length,onClick:()=>j(Ct),children:["批量修改协议（",Ct.length,"）"]}),Ct.length>0&&t.jsx("button",{onClick:()=>na([]),children:"清空选择"})]}),Yt&&!Et.length&&t.jsx("p",{className:"beauty-empty",children:Wt!=="all"||$a?"没有符合条件的提交，试试其他状态或名称。":"还没有提交。点击「投稿获取分享码」分享你的第一份美化吧。"}),Et.map(l=>t.jsxs("article",{children:[l.shareCode&&!l.pendingRevision&&t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:Ct.some(L=>L.id===l.id),onChange:L=>na(at=>L.target.checked?[...at.filter(Gt=>Gt.id!==l.id),l]:at.filter(Gt=>Gt.id!==l.id))}),"选择修改协议"]}),t.jsx("strong",{children:l.metadata.name}),t.jsxs("p",{className:"beauty-item-meta",children:[l.kind==="appearance"?"桌面主题":"美化预设"," ",t.jsx("span",{className:`beauty-status is-${l.status}`,children:l.status==="pending"?"人工审核中":l.status==="approved"?"审核通过":"已退回"})]}),l.status==="pending"&&t.jsx("p",{className:"beauty-share-message",children:"人工审核通常需要 1–2 天，请耐心等待。"}),l.reviewNote&&t.jsxs("p",{className:"beauty-share-message",children:["审核说明：",l.reviewNote]}),l.shareCode&&t.jsxs(t.Fragment,{children:[t.jsx("p",{className:"beauty-share-code",children:l.shareCode}),l.status!=="approved"&&t.jsx("p",{children:"分享码仍提供上次审核通过的版本。"}),t.jsx("button",{onClick:()=>R(async()=>{await gr({content:`${l.shareCode}
在糯米机「聊天装扮」或「外观装扮」的「导入装扮 → 用码领取」输入此码，自动识别美化类型。`,fileName:"美化分享码.txt",mimeType:"text/plain"})}),children:"分享码保存为文件"}),t.jsx("button",{onClick:()=>R(async()=>{await navigator.clipboard.writeText(l.shareCode),T("美化码已复制")}),children:"复制美化码"})]}),t.jsxs("div",{className:"beauty-share-actions",children:[l.shareCode&&t.jsx("button",{onClick:()=>R(async()=>{const{openBeautyPoster:L}=await re(async()=>{const{openBeautyPoster:at}=await import("./BeautyPosterDialog-rq9MtIUT.js");return{openBeautyPoster:at}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]));await L(l.shareCode)}),children:"分享预览图"}),t.jsx("button",{disabled:!!l.pendingRevision||!b&&l.kind!==e,onClick:()=>{var L;nt(l),p(null),aa(null),b&&(ma(l.kind),et(((L=r.find(at=>at.kind===l.kind))==null?void 0:L.id)||"file"),ka(null)),Zt({...l.metadata,allowPublicListing:!l.catalogHidden&&l.metadata.allowPublicListing===!0,exportVersion:Ka}),m("submit")},children:"选择文件更新"}),t.jsx("button",{disabled:!!l.pendingRevision,onClick:()=>pt(l),children:"一键更新"}),l.shareCode&&t.jsx("button",{disabled:!!l.pendingRevision,onClick:()=>j([l]),children:"修改协议"}),!l.catalogHidden&&(l.catalogPublic||l.metadata.allowPublicListing)&&t.jsx("button",{onClick:()=>R(async()=>{await ta(`/submissions/${l.id}/hide-catalog`,{method:"POST",token:h.token}),await F(),T("已取消公开展示。静态目录与缓存会稍后更新，已下载副本无法收回；原分享码仍可使用。")}),children:"取消公开展示"}),t.jsx("button",{onClick:()=>ia(l.id),children:"删除"})]}),!b&&l.kind!==e&&t.jsxs("p",{children:["请到",l.kind==="appearance"?"桌面主题":"美化预设","更新此作品。"]}),La===l.id&&t.jsxs("div",{className:"beauty-delete-confirm",children:[t.jsxs("p",{children:["删除「",l.metadata.name,"」？分享码立即失效，已下载的副本无法收回。"]}),t.jsx("button",{onClick:()=>R(async()=>{await ta(`/submissions/${l.id}`,{method:"DELETE",token:h.token}),(Bt==null?void 0:Bt.id)===l.id&&nt(null),await F(),T("已删除该作品。")}),children:"确认删除"}),t.jsx("button",{onClick:()=>ia(null),children:"取消"})]})]},l.id)),Nt.total>0&&t.jsxs("div",{className:"beauty-pagination","aria-label":"我的提交分页",children:[t.jsx("button",{disabled:!Nt.offset,onClick:()=>R(()=>F(h,Math.max(0,Nt.offset-Nt.pageSize))),children:"上一页"}),t.jsxs("span",{children:["第 ",Math.floor(Nt.offset/Nt.pageSize)+1," / ",Math.max(1,Math.ceil(Nt.total/Nt.pageSize))," 页"]}),t.jsx("button",{disabled:Nt.nextOffset===null,onClick:()=>R(()=>F(h,Nt.nextOffset)),children:"下一页"})]})]})]}):t.jsxs("div",{children:[t.jsx("p",{children:d==="inbox"?"用投稿时的作者码和密码登录，即可查看读者给你作品的 Repo。":"首次提交建立作者身份，当前浏览器会记住登录。换设备时，用作者码和密码恢复。"}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{"aria-pressed":!z,onClick:()=>O(!1),children:"首次使用"}),t.jsx("button",{"aria-pressed":z,onClick:()=>O(!0),children:"恢复作者身份"})]}),z&&t.jsxs("label",{children:["作者码",t.jsx("input",{value:Q,maxLength:20,autoComplete:"username",onChange:l=>Z(l.target.value)})]}),t.jsxs("label",{children:["密码（12–128 字符）",t.jsx("input",{type:"password",value:tt,minLength:12,maxLength:128,autoComplete:z?"current-password":"new-password",onChange:l=>H(l.target.value)})]}),!z&&t.jsxs("label",{children:["再次输入密码",t.jsx("input",{type:"password",value:J,maxLength:128,autoComplete:"new-password",onChange:l=>Y(l.target.value)})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",checked:q,onChange:l=>$(l.target.checked)}),"记住作者身份，随个人完整备份搬家（含密码，不进入美化分享文件）"]}),t.jsx("button",{onClick:rt,children:z?"登录":"建立作者身份"})]})})]}),g&&t.jsx("p",{role:"status",children:"处理中，请稍候…"})]}),It&&h&&t.jsx($n,{items:It,session:h,onClose:()=>j(null),onDone:async()=>{na([]),await F()}}),St&&t.jsxs(_a,{title:"提交新版装扮",confirm:"提交审核",onClose:()=>_t(null),onConfirm:async()=>{var Dt,ca;if(!h)throw Error("请重新登录作者身份");const l=St,L=Ja(vt,l.item.kind),at=await Pe(L,l.item.kind);if(await((ca=(Dt=l.source).beforeSubmit)==null?void 0:ca.call(Dt)),!await vr(L))throw Error("尚未确认文件分享");const Gt=await ta(`/submissions/${l.item.id}`,{method:"POST",token:h.token,body:{metadata:{...l.item.metadata,allowPublicListing:!l.item.catalogHidden&&l.item.metadata.allowPublicListing===!0,exportVersion:Ka},...!l.item.catalogHidden&&l.item.metadata.allowPublicListing?{catalogCover:Ze(W)}:{},package:L,expectedRevision:l.item.latestRevision}});zt("submit","revision");try{await Qe(h.authorCode,l.item.id,{sourceId:l.source.bindingId,kind:l.item.kind,fingerprint:at,revision:Gt.revision,selection:l.selection})}catch{it("新版已提交，但本机关联未保存，请勿重复提交。")}T("新版已送交人工审核，通常需要 1–2 天。通过后原分享码将提供新版，审核期间继续提供已通过的版本。"),_t(null);try{await F()}catch{it("提交成功，状态刷新失败，请手动刷新。")}},children:[t.jsx("p",{children:"检测到您的原始装扮已经更新，是否提交？"}),t.jsxs("p",{children:["「",St.source.name,"」"]}),t.jsx(We,{pack:St.pack,selection:St.selection,onChange:l=>_t({...St,selection:l})}),t.jsx("p",{children:"沿用原投稿的署名和使用规范。需要修改说明时，请使用「选择文件更新」。"}),!St.item.catalogHidden&&St.item.metadata.allowPublicListing&&t.jsx(Lr,{pack:vt,cover:W,onCover:Rt}),t.jsxs("details",{children:[t.jsx("summary",{children:"查看本次更新预览"}),t.jsx(ba,{data:vt})]})]})]})}function Wn({entry:e,onOpen:r,getUsage:o,...s}){const i=n.useRef(null),c=n.useRef(e);c.current=e;const[w,E]=n.useState(!1),[b,C]=n.useState(),[M,B]=n.useState("");n.useEffect(()=>{const d=new IntersectionObserver(m=>{m.some(h=>h.isIntersecting)&&(E(!0),d.disconnect())},{rootMargin:"100px"});return i.current&&d.observe(i.current),()=>d.disconnect()},[]),n.useEffect(()=>{if(!w)return;let d=!0;return C(void 0),B(""),po(c.current).then(m=>{d&&C(m)}).catch(m=>{d&&B(m instanceof Error?m.message:"装扮读取失败")}),()=>{d=!1}},[w,e.id,e.revision]);const[A,f]=n.useState("");return n.useEffect(()=>{let d=!0;return f(""),b&&o&&o(b.pack).then(m=>{d&&f(m)}),()=>{d=!1}},[b,o]),t.jsxs("article",{className:"wardrobe-item",children:[t.jsxs("button",{ref:i,type:"button",className:"wardrobe-tile",onClick:()=>r(e,b),"aria-label":`预览 ${e.name}`,children:[t.jsx("div",{className:"wardrobe-cover","aria-hidden":"true",children:b?t.jsx(ba,{data:b.pack,compact:!0}):t.jsx("span",{className:"wardrobe-placeholder",children:M?"点按重试预览":"预览载入中"})}),t.jsx("strong",{children:e.name}),A&&t.jsx("span",{className:"wardrobe-usage",children:A}),t.jsx("span",{className:"wardrobe-credit",children:b?`${Yr(b.origin)}${b.origin.credit?" · "+b.origin.credit:""}${fa(b.origin)?"":" · 禁止二改"}`:M?"读取失败 · 可重试或删除":"正在读取来源"})]}),M&&t.jsx("p",{className:"wardrobe-credit",role:"alert",children:M}),t.jsx(co,{entry:e,origin:b==null?void 0:b.origin,...s}),(b==null?void 0:b.share)&&t.jsx(Wr,{share:b.share})]})}function co({entry:e,origin:r,onEdit:o,onShare:s,onDelete:i,onUpdate:c}){const[w,E]=n.useState(!1);return r?r.kind==="builtin"?null:t.jsxs("div",{className:"wardrobe-card-actions","aria-label":`${e.name}的操作`,children:[r.kind==="imported"&&r.share&&c&&t.jsx("button",{disabled:w,onClick:async()=>{E(!0);try{await c(e)}finally{E(!1)}},children:w?"检查中…":"检查更新"}),o&&t.jsx("button",{disabled:!fa(r),title:fa(r)?void 0:"作者禁止二改",onClick:()=>o(e),children:"编辑"}),r.kind==="self"&&s&&t.jsx("button",{onClick:()=>s(e),children:"分享"}),i&&t.jsx("button",{className:"is-danger",onClick:()=>i(e),children:"删除"})]}):i?t.jsx("div",{className:"wardrobe-card-actions","aria-label":`${e.name}的操作`,children:t.jsx("button",{className:"is-danger",onClick:()=>i(e),children:"删除"})}):null}async function po(e){const r=await(e.readLocal||e.read)();let o=null;try{const s=await At.getAsset("beauty_source_"+await e.attributionKey()),i=s?JSON.parse(s):null;i!=null&&i.metadata&&/^S-[A-F0-9]{12}$/.test(i.code)&&(o=i)}catch{}return{pack:r,share:o,origin:await $t(await e.attributionKey())}}function Un({entry:e,initial:r,onClose:o,onApply:s,onEdit:i,onExport:c,onShare:w,onDelete:E,onUpdate:b}){var q,$;const{dialog:C,trial:M}=hn(),[B,A]=n.useState(!1),[f,d]=n.useState(r),[m,h]=n.useState(""),[v,x]=n.useState(0);qa(()=>(B||o(),!0),40),n.useEffect(()=>{if(r)return;let k=!0;return h(""),po(e).then(G=>{k&&d(G)}).catch(G=>{k&&h(G instanceof Error?G.message:"预览读取失败")}),()=>{k=!1}},[e,r,v]);const U=(q=f==null?void 0:f.share)==null?void 0:q.metadata;return Qa.createPortal(t.jsxs("dialog",{ref:C,className:"wardrobe-detail","aria-labelledby":"wardrobe-detail-title",onCancel:k=>{k.preventDefault(),B||o()},children:[t.jsxs("header",{children:[t.jsx("button",{type:"button",disabled:B,onClick:o,"aria-label":"返回我的装扮",children:"‹"}),t.jsx("span",{children:"装扮预览"}),f!=null&&f.share?t.jsx(Wr,{share:f.share}):t.jsx("span",{className:"wardrobe-detail-label",children:"本机"})]}),t.jsxs("div",{className:"wardrobe-detail-scroll",children:[t.jsx("div",{className:"wardrobe-detail-stage",children:f?t.jsx(ba,{data:f.pack}):m?t.jsxs("div",{role:"alert",children:[t.jsx("p",{children:m}),t.jsx("button",{onClick:()=>x(k=>k+1),children:"重新载入"})]}):t.jsx("p",{role:"status",children:"正在载入预览…"})}),t.jsxs("div",{className:"wardrobe-detail-info",children:[t.jsx("h2",{id:"wardrobe-detail-title",children:e.name}),t.jsx("p",{children:U?`作者 · ${U.credit}`:"保存在这台设备上的装扮"}),f&&t.jsxs("p",{children:[Yr(f.origin),fa(f.origin)?"":" · 作者禁止二改，编辑已锁定"]}),t.jsx(co,{entry:e,origin:f==null?void 0:f.origin,onEdit:i?k=>{o(),i(k)}:void 0,onShare:w?k=>{o(),w(k)}:void 0,onUpdate:b?k=>{o(),b(k)}:void 0,onDelete:E?k=>{o(),E(k)}:void 0}),e.contents&&t.jsxs("p",{children:["会应用：",e.contents,"。按作者提供的完整作品应用。"]}),U&&t.jsxs("details",{children:[t.jsx("summary",{children:"作者留言与使用规范"}),U.message&&t.jsx("p",{className:"wardrobe-message",children:U.message}),t.jsxs("p",{children:[U.allowRemix?"允许二改":"不允许二改"," · ",U.allowRedistribute?"允许二次传播":"不允许二次传播"]}),t.jsxs("p",{children:["导出版本：",U.exportVersion]}),t.jsxs("p",{children:["Repo：",U.platforms.join("、"),U.contact&&` · ${U.contact}`]}),t.jsx("p",{children:U.bugFeedback==="welcome"?"欢迎反馈 Bug":"Bug 请自行修复处理"})]})]})]}),f&&m&&t.jsx("p",{role:"alert",children:m}),t.jsxs("footer",{children:[M&&e.kind==="chat-decoration"&&!(($=e.categories)!=null&&$.some(k=>["date","story","collaboration","journal","schedule"].includes(k)))?t.jsx("button",{type:"button",disabled:!f||B,onClick:async()=>{if(f){A(!0),h("");try{await M.start(jt(f.pack),f.origin)}catch(k){h(k instanceof Error?k.message:"试用失败")}finally{A(!1)}}},children:B?"准备中…":"试用"}):t.jsx("span",{children:"应用后查看实际效果"}),t.jsx("button",{type:"button",disabled:!f||B,onClick:()=>{o(),s(e)},children:"立即应用"})]})]}),document.body)}function ha({entries:e,getUsage:r,onApply:o,onEdit:s,onExport:i,onShare:c,onDelete:w,onUpdate:E,searchOpen:b=!1,title:C="我的收藏"}){const[M,B]=n.useState("");n.useEffect(()=>{b||(B(""),f(0))},[b]);const[A,f]=n.useState(0),[d,m]=n.useState(),h=e.filter($=>$.name.toLocaleLowerCase().includes(M.trim().toLocaleLowerCase())),v=Math.max(1,Math.ceil(h.length/12)),x=Math.min(A,v-1),U=n.useRef(null),q=$=>{var k;f($),(k=U.current)==null||k.scrollIntoView({block:"start"})};return t.jsxs("div",{ref:U,className:"wardrobe-library",children:[b&&t.jsx("input",{autoFocus:!0,className:"wardrobe-search","aria-label":"查找本机装扮",placeholder:"搜索已收藏的装扮",value:M,onChange:$=>{B($.target.value),f(0)}}),t.jsxs("div",{className:"wardrobe-list-caption",children:[t.jsx("h3",{children:C}),t.jsxs("span",{children:["本机 · ",h.length," 款"]})]}),t.jsx("div",{className:"wardrobe-grid",children:h.slice(x*12,x*12+12).map($=>t.jsx(Wn,{getUsage:r,entry:$,onEdit:s,onShare:c,onDelete:w,onUpdate:E,onOpen:(k,G)=>m({entry:k,loaded:G})},$.id))}),!h.length&&t.jsxs("div",{className:"wardrobe-empty",children:[t.jsx("span",{children:"✧"}),t.jsx("h3",{children:M?"没有找到这款装扮":"把喜欢的装扮留在这里"}),t.jsx("p",{children:M?"换个名称试试。":"保存预设、导入文件或用分享码领取后，就能在这里预览和应用。"})]}),v>1&&t.jsxs("nav",{className:"wardrobe-pagination","aria-label":"本机装扮分页",children:[t.jsx("button",{disabled:x===0,onClick:()=>q(x-1),children:"上一页"}),t.jsxs("span",{children:[x+1," / ",v]}),t.jsx("button",{disabled:x+1===v,onClick:()=>q(x+1),children:"下一页"})]}),d&&t.jsx(Un,{entry:d.entry,initial:d.loaded,onClose:()=>m(void 0),onApply:o,onEdit:s,onExport:i,onShare:c,onDelete:w,onUpdate:E})]})}function Qn(e){const r=new Map;return{text:e.replace(/data:image\/[\w.+-]+;base64,[a-z\d+/=\r\n]+/gi,s=>{let i=`sully-embedded-image-${r.size+1}`;for(;e.includes(i);)i+="-asset";return r.set(i,s),i}),count:r.size,expand:s=>s.replace(/sully-embedded-image-\d+(?:-asset)*/g,i=>r.get(i)??i)}}function Zn({value:e,onChange:r,...o}){const s=n.useMemo(()=>Qn(e),[e]),[i,c]=n.useState("");return t.jsxs(t.Fragment,{children:[t.jsx("textarea",{...o,value:s.text,onChange:w=>r(s.expand(w.target.value))}),(s.count>0||e.includes("blobref:"))&&t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"图片使用短名称显示；复制完整 CSS 时会包含图片。"}),t.jsx("button",{type:"button",disabled:o.disabled,onClick:async()=>{try{await navigator.clipboard.writeText(await $r(e)),c("已复制完整 CSS")}catch{c("复制失败，请重试")}},children:"复制完整 CSS（含图片）"}),i&&t.jsx("p",{role:"status",children:i})]})]})}const de={avatarDecorationX:Ee.avatarDecorationX,avatarDecorationY:Ee.avatarDecorationY,avatarDecorationScale:Ee.avatarDecorationScale,avatarDecorationRotate:0};function Yn(e,r,o,s=de){if(!Number.isFinite(r)||!Number.isFinite(o)||r<=0||o<=0)throw Error("头像框图片尺寸无效");return`.sully-chat-avatar-wrap::after {
  content: ''; position: absolute; inset: auto;
  left: ${s.avatarDecorationX}%; top: ${s.avatarDecorationY}%;
  width: ${s.avatarDecorationScale*100}%; height: auto; aspect-ratio: ${r} / ${o};
  transform: translate(-50%, -50%) rotate(${s.avatarDecorationRotate}deg);
  background: url(${JSON.stringify(e)}) center / 100% 100% no-repeat;
  pointer-events: none; z-index: 2;
}
.sully-chat-message-avatar-img { border-radius: 50%; }`}function Kn({css:e,disabled:r,onChange:o,onBusy:s,onError:i}){const[c,w]=n.useState(null),[E,b]=n.useState({...de}),C=n.useRef(!0);n.useEffect(()=>(C.current=!0,()=>{C.current=!1}),[]);const[M,B]=n.useState(()=>me(e));n.useEffect(()=>{e.trim()&&B(me(e))},[e]);const A=(d,m,h,v=de)=>he(Yn(d,m,h,v),M),f=c&&e===A(c.image,c.width,c.height,E);return t.jsxs(t.Fragment,{children:[t.jsxs("label",{children:["头像框给谁用",t.jsx("select",{"aria-label":"头像框给谁用",disabled:r,value:M,onChange:d=>{const m=d.target.value;B(m),o(he(e,m))},children:Xe.map(([d,m])=>t.jsx("option",{value:d,children:m},d))})]}),t.jsxs("label",{children:["选择透明头像框图片",t.jsx("input",{type:"file",accept:"image/*",disabled:r,onChange:async d=>{var v;const m=(v=d.target.files)==null?void 0:v[0];if(d.target.value="",!m)return;s(!0),i("");let h;try{if(m.size>12*1024*1024)throw Error("请选择 12 MB 以内的图片");if(!m.type.startsWith("image/"))throw Error("请上传图片文件");h=URL.createObjectURL(m);const x=new Image;if(await new Promise(($,k)=>{x.onload=()=>$(),x.onerror=()=>k(Error("头像框图片读取失败")),x.src=h}),!C.current)return;const{token:U}=await jo(m);if(!C.current)return;const q={image:U,width:x.naturalWidth,height:x.naturalHeight};w(q),b({...de}),o(A(U,q.width,q.height))}catch(x){C.current&&i(x instanceof Error?x.message:"图片读取失败")}finally{h&&URL.revokeObjectURL(h),C.current&&s(!1)}}})]}),f&&t.jsxs("fieldset",{disabled:r,children:[t.jsx("legend",{children:"头像框位置与大小"}),[["avatarDecorationX","左右位置",0,100,.1],["avatarDecorationY","上下位置",0,100,.1],["avatarDecorationScale","缩放",.5,3,.01],["avatarDecorationRotate","旋转",-180,180,1]].map(([d,m,h,v,x])=>t.jsxs("label",{children:[m,"：",E[d],t.jsx("input",{"aria-label":m,type:"range",min:h,max:v,step:x,value:E[d],onChange:U=>{const q={...E,[d]:Number(U.target.value)};b(q),o(A(c.image,c.width,c.height,q))}})]},d))]})]})}function Ye({preset:e,category:r}){var s;const o=n.useMemo(()=>{if(r==="whitebox"||r==="collaboration")return e;const i=r==="profile"?{profile:e.parts.profile||{customCss:""}}:r==="date"?{date:e.parts.date||{preset:"none"}}:r==="story"?{story:e.parts.story||{preset:"none"}}:r==="journal"?{journal:e.parts.journal||{preset:"original"}}:r==="schedule"?{schedule:e.parts.schedule||{preset:"original"}}:r==="psyche"?{psyche:e.parts.psyche||{styleId:"echo"}}:r==="avatar"?{bubbles:e.parts.bubbles||Vt.default,css:[...(e.parts.css||"").matchAll(ie("avatar"))].map(c=>c[0]).join(`
`)||void 0}:r==="bubbles"?{bubbles:e.parts.bubbles||Vt.default}:r==="background"?{background:e.parts.background||{image:null,style:"plain"},css:e.parts.css}:{};return{...e,parts:i}},[e,r]);return r==="sound"?t.jsxs("div",{className:"decoration-sound-thumb","aria-hidden":"true",children:[t.jsx("svg",{viewBox:"0 0 80 48",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",children:t.jsx("path",{d:"M8 21v6m10-12v18m11-23v28m11-34v40m11-32v24m11-19v14m10-10v6"})}),t.jsx("small",{children:(s=e.parts.sound)!=null&&s.src&&e.parts.sound.src!=="none"?"消息提示音":"默认提示音"})]}):t.jsx("div",{className:"decoration-mini-preview","aria-hidden":"true",children:t.jsx(ba,{data:o,compact:!0,thumbnailPart:r==="whitebox"?"full":r})})}function uo({getUsage:e,entry:r,category:o,disabled:s,onChoose:i}){const c=n.useRef(r.readLocal||r.read);c.current=r.readLocal||r.read;const[w,E]=n.useState(null),[b,C]=n.useState(!1);n.useEffect(()=>{let A=!0;return E(null),C(!1),Promise.resolve().then(()=>c.current()).then(f=>{A&&E(jt(f))}).catch(()=>{A&&C(!0)}),()=>{A=!1}},[r.id,r.revision]);const[M,B]=n.useState("");return n.useEffect(()=>{let A=!0;return B(""),w&&e&&e(w).then(f=>{A&&B(f)}),()=>{A=!1}},[w,e]),t.jsxs("button",{className:"decoration-preset-tile","aria-label":`选择 ${r.name}`,disabled:s,onClick:i,children:[t.jsx("span",{className:"decoration-preset-tile-image","data-category":o,children:w?t.jsx(Ye,{preset:w,category:o}):t.jsx("span",{className:"decoration-thumbnail-loading",children:b?"预览暂不可用":"载入预览…"})}),t.jsx("strong",{children:r.name}),M&&t.jsx("span",{className:"wardrobe-usage",children:M}),t.jsxs("small",{children:["选择这款 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})}const le=6;function Jn({getUsage:e,entries:r,busy:o,error:s,onClose:i,onChoose:c,onDelete:w,onSave:E}){const b=n.useRef(null),C=n.useRef(null),[M,B]=n.useState(""),[A,f]=n.useState(0),d=n.useMemo(()=>r.filter(v=>v.name.toLocaleLowerCase().includes(M.trim().toLocaleLowerCase())),[r,M]),m=Math.max(1,Math.ceil(d.length/le)),h=Math.min(A,m-1);return n.useEffect(()=>{var v;return(v=b.current)==null||v.showModal(),()=>{var x;return(x=b.current)==null?void 0:x.close()}},[]),n.useEffect(()=>{f(h),C.current&&(C.current.scrollTop=0)},[h,M]),t.jsxs("dialog",{ref:b,className:"outfit-collection","aria-labelledby":"outfit-collection-title",onCancel:v=>{v.preventDefault(),o||i()},children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("h2",{id:"outfit-collection-title",children:"搭配收藏"}),t.jsx("p",{children:"选中后先预览，喜欢再应用。"})]}),t.jsx("button",{disabled:o,"aria-label":"关闭搭配收藏",onClick:i,children:"×"})]}),t.jsxs("div",{className:"outfit-collection-tools",children:[t.jsx("input",{type:"search","aria-label":"搜索搭配收藏",placeholder:"搜索搭配名称",value:M,onChange:v=>{B(v.target.value),f(0)}}),t.jsx("button",{disabled:o,onClick:E,children:"保存当前搭配"})]}),t.jsxs("div",{className:"outfit-collection-count",role:"status",children:[M.trim()?`找到 ${d.length} 套`:`共 ${r.length} 套`," · 每页 ",le," 套"]}),t.jsxs("div",{className:"outfit-collection-results",ref:C,children:[d.slice(h*le,(h+1)*le).map(v=>t.jsxs("article",{children:[t.jsx(uo,{getUsage:e,entry:v,category:"whitebox",disabled:o,onChoose:()=>c(v)}),t.jsx("button",{className:"outfit-collection-delete",disabled:o,"aria-label":`删除搭配 ${v.name}`,onClick:()=>w(v),children:"删除"})]},v.id)),!d.length&&t.jsx("p",{className:"outfit-collection-empty",children:M.trim()?"没有找到这套搭配，换个名称试试。":"还没有收藏。把当前喜欢的组合保存下来吧。"})]}),s&&t.jsx("p",{role:"alert",children:s}),t.jsxs("footer",{children:[t.jsx("button",{disabled:o||h===0,onClick:()=>f(h-1),children:"上一页"}),t.jsx("label",{children:t.jsx("select",{"aria-label":"跳转到搭配页",disabled:o||m===1,value:h,onChange:v=>f(Number(v.target.value)),children:Array.from({length:m},(v,x)=>t.jsxs("option",{value:x,children:["第 ",x+1," / ",m," 页"]},x))})}),t.jsx("button",{disabled:o||h===m-1,onClick:()=>f(h+1),children:"下一页"})]})]})}function Xn(e,r){const[o,s]=n.useState(e);return n.useEffect(()=>{if(!r){s(e);return}const i=setTimeout(()=>s(e),300);return()=>clearTimeout(i)},[e,r]),r?o:e}const Xt=({active:e,label:r,desc:o,onClick:s})=>t.jsxs("button",{onClick:s,className:`px-3 py-2 text-[11px] font-bold rounded-xl border transition-all active:scale-95 ${e?"bg-primary/10 text-primary border-primary/30 ring-1 ring-primary/20":"bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`,children:[t.jsx("div",{children:r}),o&&t.jsx("div",{className:"text-[9px] font-normal mt-0.5 opacity-70",children:o})]}),t2=({value:e,onChange:r})=>t.jsxs("div",{className:"space-y-4",children:[t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"头像显示"}),t.jsx("div",{className:"flex gap-2 flex-wrap",children:[["both","全部显示"],["hide_ai","隐藏角色侧"],["hide_user","隐藏我的"],["hide_both","全部隐藏"]].map(([o,s])=>t.jsx(Xt,{active:(e.chatAvatarVisibility||"both")===o,label:s,onClick:()=>r({chatAvatarVisibility:o})},o))}),(e.chatAvatarVisibility||"both")!=="both"&&t.jsxs("label",{className:"flex items-center gap-2 mt-2 text-[11px] text-slate-500",children:[t.jsx("input",{type:"checkbox",checked:!!e.chatSnapToEdge,onChange:o=>r({chatSnapToEdge:o.target.checked}),className:"accent-current"}),"隐藏的一侧气泡贴边（收回头像空位）"]})]}),t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"头像位置"}),t.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.jsx(Xt,{active:(e.chatAvatarPlacement||"beside")==="beside",label:"气泡旁（默认）",desc:"跟随头像出现频率",onClick:()=>r({chatAvatarPlacement:"beside"})}),t.jsx(Xt,{active:e.chatAvatarPlacement==="above_group",label:"每轮气泡上方",desc:"连续气泡共用一次头像",onClick:()=>r({chatAvatarPlacement:"above_group"})})]})]}),(e.chatAvatarPlacement||"beside")==="beside"&&t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"头像对齐气泡"}),t.jsx("div",{className:"flex gap-2 flex-wrap",children:[["bottom","底部（默认）"],["top","顶部"],["center","垂直居中"]].map(([o,s])=>t.jsx(Xt,{active:(e.chatAvatarAlign||"bottom")===o,label:s,onClick:()=>r({chatAvatarAlign:o})},o))}),t.jsxs("div",{className:"flex items-center gap-3 mt-2",children:[t.jsx("span",{className:"text-[11px] text-slate-500 shrink-0",children:"垂直微调"}),t.jsx("input",{type:"range",min:-16,max:16,step:2,value:e.chatAvatarOffsetY||0,onChange:o=>r({chatAvatarOffsetY:Number(o.target.value)}),className:"flex-1 accent-current"}),t.jsxs("span",{className:"text-[11px] font-mono text-slate-500 w-10 text-right",children:[e.chatAvatarOffsetY||0,"px"]})]})]}),t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"气泡正文字号"}),t.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.jsx(Xt,{active:!e.chatBubbleFontSize,label:"默认",onClick:()=>r({chatBubbleFontSize:0})}),[12,13,14,15,16].map(o=>t.jsx(Xt,{active:e.chatBubbleFontSize===o,label:`${o}px`,onClick:()=>r({chatBubbleFontSize:o})},o))]})]}),t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"气泡正文行距"}),t.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.jsx(Xt,{active:!e.chatBubbleLineHeight,label:"默认",onClick:()=>r({chatBubbleLineHeight:0})}),[1.2,1.35,1.5,1.7].map(o=>t.jsx(Xt,{active:e.chatBubbleLineHeight===o,label:String(o),onClick:()=>r({chatBubbleLineHeight:o})},o))]})]}),t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"气泡与头像间距"}),t.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.jsx(Xt,{active:!e.chatBubbleIndent,label:"默认 (48px)",onClick:()=>r({chatBubbleIndent:0})}),[28,60,72].map(o=>t.jsx(Xt,{active:e.chatBubbleIndent===o,label:`${o}px`,onClick:()=>r({chatBubbleIndent:o})},o))]})]}),t.jsxs("div",{children:[t.jsx("h3",{className:"text-[11px] font-bold text-slate-500 mb-2",children:"HTML / 心象 / 音乐卡片位置"}),t.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.jsx(Xt,{active:(e.chatModuleAlign||"center")==="center",label:"水平居中（默认）",desc:"卡片类内容居中显示",onClick:()=>r({chatModuleAlign:"center"})}),t.jsx(Xt,{active:e.chatModuleAlign==="anchor",label:"贴气泡列",desc:"跟气泡同侧，旧版观感",onClick:()=>r({chatModuleAlign:"anchor"})})]}),t.jsx("p",{className:"mt-1.5 text-[10px] text-slate-400",children:"角色发的 HTML 卡片、心象（思考链）卡片和音乐（一起听）卡片的横向位置。可在白框进阶预览里切换对应卡片查看效果。"})]})]}),Fr={chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"bottom",chatAvatarOffsetY:0,chatBubbleFontSize:0,chatBubbleLineHeight:0,chatBubbleIndent:0,chatSnapToEdge:!1,chatModuleAlign:"center"},a2=[{name:"默认聊天",desc:"柔和通用的聊天壳",config:{chatChromeStyle:"soft",chatBackgroundStyle:"plain",chatHeaderStyle:"default",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatBubbleStyle:"modern",chatMessageSpacing:"default",chatInputStyle:"rounded",chatSendButtonStyle:"circle",chatShowTimestamp:"always",chatTimestampPosition:"below"}},{name:"WeChat",desc:"平整克制的熟悉感",config:{chatChromeStyle:"flat",chatBackgroundStyle:"paper",chatHeaderStyle:"wechat",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatStatusStyle:"dot",chatAvatarShape:"square",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatBubbleStyle:"wechat",chatMessageSpacing:"default",chatInputStyle:"wechat",chatSendButtonStyle:"pill",chatShowTimestamp:"always",chatTimestampPosition:"top_center"}},{name:"Telegram",desc:"轻盈通透的玻璃感",config:{chatChromeStyle:"floating",chatBackgroundStyle:"mesh",chatHeaderStyle:"telegram",chatHeaderAlign:"center",chatHeaderDensity:"default",chatStatusStyle:"pill",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatBubbleStyle:"flat",chatMessageSpacing:"spacious",chatInputStyle:"telegram",chatSendButtonStyle:"circle",chatShowTimestamp:"always",chatTimestampPosition:"below"}},{name:"Discord",desc:"频道感更强的界面",config:{chatChromeStyle:"floating",chatBackgroundStyle:"grid",chatHeaderStyle:"discord",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"pill",chatAvatarShape:"rounded",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatBubbleStyle:"shadow",chatMessageSpacing:"compact",chatInputStyle:"discord",chatSendButtonStyle:"minimal",chatShowTimestamp:"always",chatTimestampPosition:"below"}},{name:"iMessage",desc:"更圆润、更轻的气质",config:{chatChromeStyle:"soft",chatBackgroundStyle:"mesh",chatHeaderStyle:"minimal",chatHeaderAlign:"center",chatHeaderDensity:"airy",chatStatusStyle:"subtle",chatAvatarShape:"circle",chatAvatarSize:"large",chatAvatarMode:"grouped",chatBubbleStyle:"ios",chatMessageSpacing:"spacious",chatInputStyle:"ios",chatSendButtonStyle:"circle",chatShowTimestamp:"always",chatTimestampPosition:"below"}},{name:"沉浸剧场",desc:"无头像+贴边+松行距",config:{chatChromeStyle:"flat",chatBackgroundStyle:"plain",chatHeaderStyle:"minimal",chatHeaderAlign:"center",chatHeaderDensity:"compact",chatStatusStyle:"subtle",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatBubbleStyle:"flat",chatMessageSpacing:"spacious",chatInputStyle:"flat",chatSendButtonStyle:"minimal",chatShowTimestamp:"never",chatTimestampPosition:"below",chatAvatarVisibility:"hide_both",chatSnapToEdge:!0,chatBubbleLineHeight:1.5}},{name:"紧凑密聊",desc:"小字紧排+顶对齐头像",config:{chatChromeStyle:"flat",chatBackgroundStyle:"plain",chatHeaderStyle:"default",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatStatusStyle:"dot",chatAvatarShape:"rounded",chatAvatarSize:"small",chatAvatarMode:"grouped",chatBubbleStyle:"flat",chatMessageSpacing:"compact",chatInputStyle:"flat",chatSendButtonStyle:"minimal",chatShowTimestamp:"never",chatTimestampPosition:"below",chatAvatarVisibility:"both",chatAvatarAlign:"top",chatBubbleFontSize:13,chatBubbleLineHeight:1.35}},{name:"像素终端",desc:"伪窗口风格的聊天壳",config:{chatChromeStyle:"pixel",chatBackgroundStyle:"grid",chatHeaderStyle:"pixel",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatStatusStyle:"pill",chatAvatarShape:"square",chatAvatarSize:"small",chatAvatarMode:"grouped",chatBubbleStyle:"outline",chatMessageSpacing:"compact",chatInputStyle:"pixel",chatSendButtonStyle:"pill",chatShowTimestamp:"always",chatTimestampPosition:"below"}}],Tt={chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatAvatarPlacement:"beside",chatBubbleStyle:"modern",chatMessageSpacing:"default",chatShowTimestamp:"always",chatTimestampPosition:"below",chatHeaderStyle:"default",chatInputStyle:"default",chatChromeStyle:"soft",chatBackgroundStyle:"plain",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatSendButtonStyle:"circle"},Ft={chrome:[{value:"soft",label:"柔雾",desc:"轻薄玻璃感"},{value:"flat",label:"平面",desc:"更干净利落"},{value:"floating",label:"悬浮",desc:"层次更明显"},{value:"pixel",label:"像素",desc:"硬边伪窗口"}],background:[{value:"plain",label:"纯净"},{value:"grid",label:"网格"},{value:"paper",label:"纸面"},{value:"mesh",label:"氛围"}],header:[{value:"default",label:"默认"},{value:"minimal",label:"极简"},{value:"gradient",label:"渐变"},{value:"wechat",label:"微信感"},{value:"telegram",label:"Telegram"},{value:"discord",label:"Discord"},{value:"pixel",label:"像素窗"}],bubble:[{value:"modern",label:"现代"},{value:"flat",label:"扁平"},{value:"outline",label:"描边"},{value:"shadow",label:"立体"},{value:"wechat",label:"微信感"},{value:"ios",label:"iOS"}],input:[{value:"default",label:"默认"},{value:"rounded",label:"圆润"},{value:"flat",label:"扁平"},{value:"wechat",label:"微信感"},{value:"ios",label:"iOS"},{value:"telegram",label:"Telegram"},{value:"discord",label:"Discord"},{value:"pixel",label:"像素窗"}],align:[{value:"left",label:"左对齐"},{value:"center",label:"居中"}],density:[{value:"compact",label:"紧凑"},{value:"default",label:"默认"},{value:"airy",label:"舒展"}],status:[{value:"subtle",label:"弱提示"},{value:"pill",label:"状态胶囊"},{value:"dot",label:"圆点在线"}],send:[{value:"circle",label:"圆按钮"},{value:"pill",label:"胶囊按钮"},{value:"minimal",label:"极简图标"}],avatarShape:[{value:"circle",label:"圆形"},{value:"rounded",label:"圆角"},{value:"square",label:"方形"}],avatarSize:[{value:"small",label:"小"},{value:"medium",label:"中"},{value:"large",label:"大"}],avatarMode:[{value:"grouped",label:"连续共用",desc:"一串消息只露一次头像"},{value:"every_message",label:"每条都显示",desc:"每条消息都带头像"}],spacing:[{value:"compact",label:"紧凑"},{value:"default",label:"默认"},{value:"spacious",label:"宽松"}],timestamp:[{value:"always",label:"始终显示"},{value:"hover",label:"悬停（电脑）"},{value:"never",label:"不显示"}],timestampPosition:[{value:"below",label:"气泡下方",desc:"每组末尾贴边（默认）"},{value:"below_avatar",label:"头像下方",desc:"跟随双方头像居中显示"},{value:"top_center",label:"上方居中",desc:"微信式 · 按间隔分段"}],emojiSize:[{value:"small",label:"小",desc:"96px"},{value:"medium",label:"中",desc:"128px"},{value:"large",label:"大",desc:"160px · 旧版"}]},e2=e=>`rounded-2xl border px-3 py-2 text-left transition-all active:scale-[0.98] ${e?"border-primary/40 bg-primary/10 text-primary shadow-sm":"border-slate-200 bg-white text-slate-500 hover:border-slate-300"}`,Ht=({title:e,items:r,value:o,onPick:s})=>t.jsxs("div",{children:[t.jsx("div",{className:"mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400",children:e}),t.jsx("div",{className:"flex flex-wrap gap-2",children:r.map(i=>t.jsxs("button",{onClick:()=>s(i.value),className:e2(o===i.value),children:[t.jsx("div",{className:"text-[11px] font-bold",children:i.label}),i.desc&&t.jsx("div",{className:"mt-0.5 text-[9px] opacity-70",children:i.desc})]},i.value))})]});function r2({theme:e,updateTheme:r}){const o=e.chatAvatarShape||Tt.chatAvatarShape,s=e.chatAvatarSize||Tt.chatAvatarSize,i=e.chatAvatarMode||Tt.chatAvatarMode;e.chatAvatarPlacement||Tt.chatAvatarPlacement;const c=e.chatBubbleStyle||Tt.chatBubbleStyle,w=e.chatMessageSpacing||Tt.chatMessageSpacing,E=e.chatShowTimestamp||Tt.chatShowTimestamp,b=e.chatTimestampPosition||Tt.chatTimestampPosition,C=e.chatHeaderStyle||Tt.chatHeaderStyle,M=e.chatInputStyle||Tt.chatInputStyle,B=e.chatChromeStyle||Tt.chatChromeStyle,A=e.chatBackgroundStyle||Tt.chatBackgroundStyle,f=e.chatHeaderAlign||Tt.chatHeaderAlign,d=e.chatHeaderDensity||Tt.chatHeaderDensity,m=e.chatStatusStyle||Tt.chatStatusStyle,h=e.chatSendButtonStyle||Tt.chatSendButtonStyle,v=e.chatHideHeaderBuffs!==!0;return t.jsxs("div",{children:[t.jsxs("details",{className:"chat-decoration-layout-group",children:[t.jsx("summary",{children:"内置布局"}),t.jsxs("div",{children:[t.jsx("p",{className:"mb-3 text-[10px] text-slate-400",children:"一键换整套聊天壳（含头像、气泡、间距与细节微调），切预设会先清掉微调残留。"}),t.jsx("div",{className:"grid grid-cols-2 gap-2 sm:grid-cols-3",children:a2.map(x=>t.jsxs("button",{onClick:()=>r({...Fr,...x.config}),className:"rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left transition-all hover:border-primary/30 hover:bg-white active:scale-[0.98]",children:[t.jsx("div",{className:"text-xs font-bold text-slate-700",children:x.name}),t.jsx("div",{className:"mt-1 text-[10px] text-slate-400",children:x.desc})]},x.name))})]})]}),t.jsxs("details",{className:"chat-decoration-layout-group",children:[t.jsx("summary",{children:"界面风格"}),t.jsxs("div",{children:[t.jsx(Ht,{title:"聊天壳",items:Ft.chrome,value:B,onPick:x=>r({chatChromeStyle:x})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"消息区背景",items:Ft.background,value:A,onPick:x=>r({chatBackgroundStyle:x})})})]})]}),t.jsxs("details",{className:"chat-decoration-layout-group",children:[t.jsx("summary",{children:"头部与在线状态"}),t.jsxs("div",{children:[t.jsx(Ht,{title:"头部风格",items:Ft.header,value:C,onPick:x=>r({chatHeaderStyle:x})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"头部对齐",items:Ft.align,value:f,onPick:x=>r({chatHeaderAlign:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"头部密度",items:Ft.density,value:d,onPick:x=>r({chatHeaderDensity:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"在线状态样式",items:Ft.status,value:m,onPick:x=>r({chatStatusStyle:x})})}),t.jsxs("div",{className:"mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2.5",children:[t.jsxs("div",{className:"min-w-0 pr-3",children:[t.jsx("div",{className:"text-[11px] font-bold text-slate-700",children:"显示情绪栏"}),t.jsx("div",{className:"mt-0.5 text-[10px] text-slate-400",children:"角色名下方的情绪 buff 胶囊；关掉后顶栏更干净（位置/样式也可在「进阶」里用 .sully-chat-buffs 调）。"})]}),t.jsx("button",{onClick:()=>r({chatHideHeaderBuffs:v}),className:`relative h-6 w-11 shrink-0 rounded-full transition-colors ${v?"bg-primary":"bg-slate-300"}`,"aria-pressed":v,children:t.jsx("span",{className:`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${v?"left-[22px]":"left-0.5"}`})})]})]})]}),t.jsxs("details",{className:"chat-decoration-layout-group",children:[t.jsx("summary",{children:"气泡与头像"}),t.jsxs("div",{children:[t.jsx(Ht,{title:"消息气泡",items:Ft.bubble,value:c,onPick:x=>r({chatBubbleStyle:x})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"头像形状",items:Ft.avatarShape,value:o,onPick:x=>r({chatAvatarShape:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"头像尺寸",items:Ft.avatarSize,value:s,onPick:x=>r({chatAvatarSize:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"头像出现频率",items:Ft.avatarMode,value:i,onPick:x=>r({chatAvatarMode:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"消息密度",items:Ft.spacing,value:w,onPick:x=>r({chatMessageSpacing:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"时间戳",items:Ft.timestamp,value:E,onPick:x=>r({chatShowTimestamp:x})})}),t.jsxs("div",{className:"mt-4",children:[t.jsx(Ht,{title:"时间位置",items:Ft.timestampPosition,value:b,onPick:x=>r({chatTimestampPosition:x})}),t.jsx("p",{className:"mt-1.5 text-[10px] text-slate-400",children:"具体字号、胶囊底色或装饰可在「白框」里用 .sully-chat-time-divider 与 .sully-chat-timestamp 自定义。"})]})]})]}),t.jsxs("details",{className:"chat-decoration-layout-group",open:!0,children:[t.jsx("summary",{children:"细节微调"}),t.jsxs("div",{children:[t.jsx(t2,{value:e,onChange:r}),t.jsx("button",{className:"chat-decoration-link",onClick:()=>r({...Fr}),children:"微调恢复默认"})]})]}),t.jsxs("details",{className:"chat-decoration-layout-group",children:[t.jsx("summary",{children:"表情包与输入栏"}),t.jsxs("div",{children:[t.jsx(Ht,{title:"表情包大小",items:Ft.emojiSize,value:e.chatEmojiSize||"small",onPick:x=>r({chatEmojiSize:x})}),t.jsx("p",{className:"mt-2 text-[10px] text-slate-400",children:"调整当前范围内的表情包图片尺寸；全局默认也会用于群聊。用自定义 CSS 调过尺寸的美化会继续覆盖这里的设置。"}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"输入栏风格",items:Ft.input,value:M,onPick:x=>r({chatInputStyle:x})})}),t.jsx("div",{className:"mt-4",children:t.jsx(Ht,{title:"发送按钮",items:Ft.send,value:h,onPick:x=>r({chatSendButtonStyle:x})})})]})]})]})}const za=fe;function ho({getUsage:e,outfits:r=[],onOutfitsChange:o,preset:s,origin:i,initialOrigins:c,originalKey:w,theme:E,sources:b,onOpenWorkshop:C,onClose:M,onSaved:B,onShareSaved:A,maker:f,characterName:d,onApply:m}){var ia,Oa,ct,gt,xa,Ea,Sa,ga,ht,mt,aa,V;const[h,v]=n.useState(()=>structuredClone(s)),[x,U]=n.useState(""),[q,$]=n.useState(()=>c!==void 0?{...c}:Object.fromEntries(Object.keys(s.parts).map(p=>[p,i]))),[k,G]=n.useState({}),[z,O]=n.useState("both"),[Q,Z]=n.useState({}),[tt,H]=n.useState(!1),[J,Y]=n.useState(null),[S,I]=n.useState(!1),[g,X]=n.useState(!1),[dt,it]=n.useState(!1),[Ot,T]=n.useState(!1),[N,Zt]=n.useState(f||"whitebox"),[st,et]=n.useState(null),[va,ma]=n.useState(""),[wa,yt]=n.useState(0),[ka,Bt]=n.useState(!!w&&["self","remix"].includes(i.kind)),[nt,Et]=n.useState(!1),[Mt,Ct]=n.useState(""),[na,It]=n.useState(""),j=n.useMemo(()=>Kr(Object.values(q)),[q]);qa(()=>(nt||(Ot?T(!1):g?X(!1):dt?it(!1):tt?H(!1):S?I(!1):st?et(null):M()),!0),30);const Yt=!fa(j),Da=/\/\* sully-composer:background \*\/\n?([\s\S]*?)\/\* end-sully-composer:background \*\//,Nt=Te(h,N),sa=p=>v(y=>N==="date"||N==="story"?{...y,parts:{[N]:{preset:"novel",...y.parts[N],customCss:p}}}:N==="collaboration"?{...y,parts:{collaboration:{uiTheme:"sully",avatarMode:"theme",avatarStyle:"circle",...y.parts.collaboration,customCss:p}}}:N==="profile"?{...y,parts:{...y.parts,profile:{customCss:p}}}:N==="journal"?{...y,parts:{...y.parts,journal:{...y.parts.journal,customCss:p}}}:N==="schedule"?{...y,parts:{...y.parts,schedule:{...y.parts.schedule,customCss:p}}}:N==="bubbles"?{...y,parts:{...y.parts,bubbles:{...y.parts.bubbles||structuredClone(Vt.default),customCss:p}}}:N==="psyche"?{...y,parts:{...y.parts,psyche:{styleId:"echo",...y.parts.psyche,customCss:p}}}:N==="background"||N==="avatar"?{...y,parts:{...y.parts,css:be(y.parts.css||"",N,p)}}:{...y,parts:{...y.parts,css:p}}),Wt=n.useMemo(()=>({...h,parts:{...h.parts,...x.trim()?{css:[h.parts.css,x].filter(Boolean).join(`
`)}:{}}}),[h,x]),Kt=Xn(Wt,!!f),ja=async(p=!1,y=!1)=>{if(!nt){Et(!0),Ct("");try{if(!fa(j))throw Error("作者禁止二改");if(y&&j.allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能投稿分享");if(!h.name.trim())throw Error("请填写预设名称");const vt=f?Lo(f,f==="whitebox"?Wt.parts.css||"":Nt):void 0;if(f==="avatar"&&!Nt.trim())throw Error("请先选择头像框图片或填写头像框 CSS");const wt=f?Fe({...Wt,name:h.name.trim()},f):{...Wt,name:h.name.trim()};if(f==="whitebox"&&(wt.parts.css=vt),p&&m){await m(wt,j);return}const xt=await Ga(wt,Pa(j),ka?w:void 0,f?void 0:"outfit");zt("save",f||"outfit"),y&&A?await A(xt):B(wt)}catch(vt){Ct(vt instanceof Error?vt.message:"保存失败")}finally{Et(!1)}}},$a=async p=>{var y,vt,wt;if(st){Et(!0),Ct("");try{const xt=await $t(await p.attributionKey());if(!fa(xt))throw Error("作者禁止二改，请回到装扮库整套应用这份作品。");const W=jt(await(p.readLocal||p.read)()),Rt=ee(W.parts.css||""),kt=["user","ai"].filter(_=>{var R;return st==="whitebox"&&Rt.has(_==="user"?"avatar:user":"avatar:ai")||((R=W.parts.bubbles)==null?void 0:R[_].avatarDecoration)}),Aa=[...Object.keys(W.parts),...Rt];if(st==="whitebox")v(_=>{const R={..._.parts,...W.parts,layout:W.parts.layout?{...te,...W.parts.layout}:{..._.parts.layout,...Oo}};if(W.parts.css!==void 0){for(const ft of Rt)ft!=="avatar:user"&&ft!=="avatar:ai"&&ft!=="layout"&&W.parts[ft]===void 0&&delete R[ft];const rt=Object.keys(W.parts).filter(ft=>ft!=="css"&&ft!=="sound"),Pt=W.parts.layout&&W.parts.bubbles&&kt.length>0;R.css=To(Ua(_.parts.css),W.parts.css,Pt?[...rt,"avatar:user","avatar:ai"]:rt);const pt=Je(W.parts.css);pt&&W.parts.sound===void 0&&(R.sound=pt)}const F=R.bubbles||(Rt.has("bubbles")&&_.parts.bubbles?Vt.default:void 0);return F&&(R.bubbles=qe(F,_.parts.bubbles,W.parts.layout&&W.parts.bubbles&&kt.length>0?["user","ai"]:kt)),{..._,parts:R}});else if(st==="avatar"){const _=Te(W,"avatar"),R=["avatarDecoration","avatarDecorationX","avatarDecorationY","avatarDecorationScale","avatarDecorationRotate"];if(f)v(F=>{const rt=structuredClone(F.parts.bubbles||Vt.default);if(W.parts.bubbles)for(const Pt of["user","ai"])for(const pt of R)rt[Pt][pt]=W.parts.bubbles[Pt][pt];return{...F,parts:{...F.parts,...W.parts.bubbles?{bubbles:rt}:{},css:be(F.parts.css||"","avatar",_)}}});else{const F=!!((y=W.parts.bubbles)!=null&&y.user.avatarDecoration||(vt=W.parts.bubbles)!=null&&vt.ai.avatarDecoration);if(!_.trim()&&!F)throw Error("这份预设没有头像框");const rt=z==="both"?["user","ai"]:[z];v(Pt=>{let pt=Pt.parts.bubbles?structuredClone(Pt.parts.bubbles):void 0;if(_.trim()){if(pt)for(const ft of rt)for(const ya of R)delete pt[ft][ya];return{...Pt,parts:{...Pt.parts,...pt?{bubbles:pt}:{},css:Le(Ba(Pt.parts.css||"",rt.map(ft=>ft==="user"?"avatar:user":"avatar:ai")),z,_)}}}if(pt=pt||structuredClone(Vt.default),W.parts.bubbles)for(const ft of rt){const ya=W.parts.bubbles[ft].avatarDecoration?W.parts.bubbles[ft]:z!=="both"?W.parts.bubbles.ai.avatarDecoration?W.parts.bubbles.ai:W.parts.bubbles.user:W.parts.bubbles[ft];for(const l of R)ya[l]!==void 0?pt[ft][l]=ya[l]:delete pt[ft][l]}return{...Pt,parts:{...Pt.parts,bubbles:pt,css:Le(Ba(Pt.parts.css||"",rt.map(ft=>ft==="user"?"avatar:user":"avatar:ai")),z,"")}}})}}else if(st==="background"){const _=(wt=(W.parts.css||"").match(Da))==null?void 0:wt[0];if(!W.parts.background&&!_)throw Error("这份预设没有聊天背景");v(R=>({...R,parts:{...R.parts,background:W.parts.background||{image:null,style:"plain"},css:[Ba(R.parts.css||"",["background"]).trim(),_].filter(Boolean).join(`
`)}}))}else if(st==="bubbles"&&W.parts.bubbles){const _=W.parts.bubbles,R=["bubbles",...kt.map(F=>F==="user"?"avatar:user":"avatar:ai")];v(F=>({...F,parts:{...F.parts,...F.parts.css?{css:Ba(F.parts.css,R)}:{},bubbles:qe(_,F.parts.bubbles)}}))}else{const _=W.parts[st];if(_===void 0)throw Error("这份预设没有对应内容");v(R=>({...R,parts:{...R.parts,...R.parts.css?{css:st==="sound"?Ua(R.parts.css):Ba(R.parts.css,[st])}:{},[st]:_}}))}if(!f&&st==="avatar"){$(F=>{const rt={...F};return z==="both"?(rt["avatar:user"]=xt,rt["avatar:ai"]=xt,delete rt.avatar):(rt.avatar&&(rt["avatar:user"]??(rt["avatar:user"]=rt.avatar),rt["avatar:ai"]??(rt["avatar:ai"]=rt.avatar),delete rt.avatar),rt["avatar:"+z]=xt),rt});const _=z==="both"?{user:p.name,ai:p.name}:{...Q,[z]:p.name},R=_.user&&_.ai&&_.user===_.ai?_.user:[_.user?`我：${_.user}`:"",_.ai?`TA：${_.ai}`:""].filter(Boolean).join(" · ");Z(_),G(F=>({...F,avatar:R||p.name}))}else $(_=>{const R={..._,...Object.fromEntries((st==="whitebox"?Aa:[st]).map(F=>[F,xt]))};if(st==="whitebox"){for(const F of kt)R["avatar:"+F]=xt;kt.length===2&&delete R.avatar,(Rt.has("background")||W.parts.background)&&delete R["background:css"]}return st==="background"&&delete R["background:css"],R}),st==="whitebox"?(Z(_=>({..._,...Object.fromEntries(kt.map(R=>[R,p.name]))})),G(_=>({..._,...Object.fromEntries(Aa.map(R=>[R,p.name])),...kt.length?{avatar:p.name}:{},whitebox:p.name}))):G(_=>({..._,[st]:p.name}));et(null),It("已加入搭配"),I(!1)}catch(xt){Ct(xt instanceof Error?xt.message:"无法读取预设")}finally{Et(!1)}}},la=b.filter(p=>{var y;return p.kind==="chat-decoration"&&(!st||((y=p.categories)==null?void 0:y.includes(st)))&&p.name.toLocaleLowerCase().includes(va.toLocaleLowerCase())}),St=Math.max(1,Math.ceil(la.length/8)),_t=Math.min(wa,St-1),La=async p=>{Et(!0),Ct("");try{const y=await $t(await p.attributionKey());if(!fa(y))throw Error("作者禁止二改");const vt=jt(await(p.readLocal||p.read)());v(vt),U(""),$(Object.fromEntries(Object.keys(vt.parts).map(wt=>[wt,y]))),G({}),Z({}),I(!1),H(!1),It("已载入搭配，点击应用搭配后才会更改角色。")}catch(y){Ct(y instanceof Error?y.message:"读取失败")}finally{Et(!1)}};return Qa.createPortal(t.jsxs("div",{"data-dress-guide":f?void 0:"outfit",className:`decoration-draft ${f?"decoration-maker":"decoration-current"}`,role:"dialog","aria-modal":"true","aria-label":f?`${(ia=za.find(([p])=>p===f))==null?void 0:ia[1]}制作器`:"我的搭配",children:[t.jsxs("header",{children:[t.jsx("button",{"data-dress-guide":f?void 0:"outfit-back",disabled:nt,onClick:M,children:"‹ 返回"}),t.jsx("strong",{children:f?`${(Oa=za.find(([p])=>p===f))==null?void 0:Oa[1]}制作器`:"我的搭配"}),t.jsx("button",{disabled:nt||Yt,onClick:()=>ja(!f),children:nt?"保存中…":f?"保存预设":"应用搭配"})]}),t.jsxs("div",{className:"decoration-composer-body",children:[t.jsxs("div",{className:"decoration-composer-preview",children:[t.jsx(ba,{data:Kt,sceneScope:!f||f==="whitebox"?"all":"preset"}),(!f||f==="whitebox")&&t.jsxs("button",{className:"decoration-layout-orb",disabled:nt||Yt,"aria-label":"调整布局","aria-expanded":dt,onClick:()=>it(!dt),children:[t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[t.jsx("path",{d:"M4 7h16M4 17h16"}),t.jsx("rect",{x:"7",y:"4",width:"4",height:"6",rx:"2"}),t.jsx("rect",{x:"14",y:"14",width:"4",height:"6",rx:"2"})]}),t.jsx("span",{children:"布局"})]}),dt&&t.jsxs("aside",{className:"decoration-layout-popover","aria-label":"布局浮窗",children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("strong",{children:"布局微调"}),t.jsx("small",{children:"边调整，边看效果"})]}),t.jsx("button",{"aria-label":"收起布局浮窗",onClick:()=>it(!1),children:"×"})]}),t.jsx("div",{className:"decoration-layout-fields",children:t.jsx(r2,{theme:{...E,...te,...h.parts.layout},updateTheme:p=>v(y=>({...y,parts:{...y.parts,...y.parts.css?{css:Ba(y.parts.css,["layout"])}:{},layout:{...y.parts.layout,...p}}}))})})]})]}),!f&&t.jsxs("button",{className:"decoration-side-toggle","aria-expanded":S,onClick:()=>I(!S),children:["搭配 ",t.jsx("span",{"aria-hidden":"true",children:"☷"})]}),!f&&t.jsxs("button",{className:"decoration-outfit-toggle","aria-label":"打开搭配收藏","aria-expanded":tt,onClick:()=>{I(!1),it(!1),Ct(""),H(!0)},children:[t.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5","aria-hidden":"true",children:[t.jsx("path",{d:"M5 4h14v17l-7-4-7 4z"}),t.jsx("path",{d:"M9 8h6"})]}),t.jsx("span",{children:"收藏"})]}),!f&&S&&t.jsx("button",{className:"decoration-side-scrim","aria-label":"收起搭配侧栏",onClick:()=>I(!1)}),t.jsxs("aside",{className:"decoration-composer-controls","data-open":S,children:[!f&&t.jsxs("header",{className:"decoration-side-header",children:[t.jsx("strong",{children:"我的选择"}),t.jsx("button",{"aria-label":"关闭搭配侧栏",onClick:()=>I(!1),children:"×"})]}),Yt&&t.jsx("p",{role:"status",children:"当前搭配包含禁止二改的作品，已锁定编辑；可以返回装扮库更换作品。"}),!f&&t.jsxs("p",{className:"decoration-current-character",children:["当前角色：",d||"当前角色"," · 点选预设搭配"]}),f&&t.jsxs("label",{className:"decoration-name",children:["名称",t.jsx("input",{disabled:nt,value:h.name,maxLength:60,onChange:p=>v({...h,name:p.target.value})})]}),(f==="story"||f==="date")&&A&&t.jsxs("div",{children:[t.jsx("button",{className:"decoration-save-outfit",disabled:nt||Yt||j.allowRedistribute===!1,onClick:()=>void ja(!1,!0),children:"保存并投稿云端"}),t.jsx("p",{children:"先保存到本机，再确认作品、署名和使用规范。人工审核通过后获得分享码；公开展示需另行勾选。"})]}),w&&["self","remix"].includes(i.kind)&&t.jsxs("label",{children:[t.jsx("input",{disabled:nt,type:"checkbox",checked:ka,onChange:p=>Bt(p.target.checked)}),"更新原预设，否则另存一份"]}),!f&&t.jsx("button",{className:"decoration-save-outfit",disabled:nt||Yt,onClick:()=>X(!0),children:"保存当前搭配"}),!f&&t.jsx("div",{className:"decoration-current-grid",children:za.filter(([p])=>p!=="schedule"&&p!=="journal"&&p!=="date"&&p!=="story"&&p!=="collaboration").map(([p,y])=>t.jsxs("button",{disabled:nt||Yt,onClick:()=>{et(p),ma(""),yt(0),Ct("")},children:[t.jsx("span",{className:"decoration-current-image",children:t.jsx(Ye,{preset:Kt,category:p})}),t.jsx("small",{children:k[p]||"当前使用"}),t.jsx("strong",{children:y})]},p))}),f&&t.jsxs("div",{className:"decoration-category-panel","aria-label":`${(ct=za.find(([p])=>p===N))==null?void 0:ct[1]}设置`,children:[t.jsxs("details",{open:!0,className:"decoration-composer-section",children:[t.jsx("summary",{children:"选择预设"}),t.jsxs("button",{className:"decoration-preset-choice",disabled:nt,onClick:()=>{et(N),ma(""),yt(0),Ct("")},children:[t.jsx("span",{className:"decoration-selected-thumb",children:t.jsx(Ye,{preset:Kt,category:N})}),t.jsxs("span",{className:"decoration-selected-copy",children:[t.jsx("small",{children:k[N]?"当前搭配":"效果预览"}),t.jsx("strong",{children:k[N]||`选择${(gt=za.find(([p])=>p===N))==null?void 0:gt[1]}预设`}),t.jsx("em",{children:"点开挑选更多款式"})]}),t.jsx("span",{className:"decoration-choice-arrow","aria-hidden":"true",children:"›"})]})]}),t.jsxs("details",{open:!0,className:"decoration-composer-section",children:[t.jsx("summary",{children:N==="date"||N==="story"?"阅读样式":N==="sound"?"制作提示音":`${(xa=za.find(([p])=>p===N))==null?void 0:xa[1]} CSS`}),N==="collaboration"&&t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"全局协同工作外观，不含任务记录、上传文件或 API 配置。"}),t.jsxs("label",{children:["基础主题",t.jsx("select",{value:((Ea=h.parts.collaboration)==null?void 0:Ea.uiTheme)||"sully",onChange:p=>v(y=>({...y,parts:{collaboration:{customCss:"",avatarMode:"theme",avatarStyle:"circle",...y.parts.collaboration,uiTheme:p.target.value}}})),children:Gr.map(p=>t.jsx("option",{value:p.id,children:p.label},p.id))})]})]}),N==="journal"&&t.jsxs("label",{children:["日记主题",t.jsx("select",{"aria-label":"日记主题",value:((Sa=h.parts.journal)==null?void 0:Sa.preset)||"original",onChange:p=>v(y=>({...y,parts:{...y.parts,journal:{...y.parts.journal,preset:p.target.value}}})),children:Ur.map(p=>t.jsx("option",{value:p.id,children:p.name},p.id))})]}),N==="schedule"&&t.jsxs("div",{children:[t.jsx("p",{children:"全局样式：同步桌面组件与聊天日程表，不更改日程内容。"}),t.jsxs("label",{children:["日程配色",t.jsxs("select",{"aria-label":"日程配色",value:((ga=h.parts.schedule)==null?void 0:ga.preset)||"original",onChange:p=>v(y=>({...y,parts:{...y.parts,schedule:{...y.parts.schedule,preset:p.target.value}}})),children:[Qr.map(p=>t.jsx("option",{value:p.id,children:p.name},p.id)),t.jsx("option",{value:"custom",children:"自定义配色"})]})]}),((ht=h.parts.schedule)==null?void 0:ht.preset)==="custom"&&["background","textColor","accentColor"].map((p,y)=>{var vt;return t.jsxs("label",{children:[["背景（颜色或渐变）","文字颜色","强调色"][y],t.jsx("input",{value:((vt=h.parts.schedule)==null?void 0:vt[p])||"",onChange:wt=>v(xt=>({...xt,parts:{...xt.parts,schedule:{...xt.parts.schedule,[p]:wt.target.value}}}))})]},p)})]}),(N==="date"||N==="story")&&t.jsxs("label",{children:["阅读样式",t.jsx("select",{value:((mt=h.parts[N])==null?void 0:mt.preset)||"none",onChange:p=>v(y=>({...y,parts:{[N]:{...y.parts[N],preset:p.target.value}}})),children:qr.map(p=>t.jsx("option",{value:p.id,children:p.name},p.id))}),t.jsx("small",{children:"选择阅读底稿后，可在下方编写 CSS；「无」恢复原界面。"})]}),N==="sound"?t.jsx(sn,{sound:h.parts.sound||null,bound:!1,showBind:!1,onChangeSound:p=>v(y=>({...y,parts:{...y.parts,sound:p}})),onChangeBound:()=>{}}):t.jsxs(t.Fragment,{children:[t.jsx("button",{onClick:async()=>{try{await navigator.clipboard.writeText(Ro(N)),It("已复制当前分类提示词")}catch{Ct("复制失败")}},children:"复制 AI 提示词"}),N==="avatar"&&t.jsx(Kn,{css:Nt,disabled:nt,onChange:sa,onBusy:Et,onError:Ct}),N==="background"&&t.jsxs("label",{children:["选择壁纸",t.jsx("input",{type:"file",accept:"image/*",disabled:nt,onChange:async p=>{var vt;const y=(vt=p.target.files)==null?void 0:vt[0];if(y)try{if(y.size>12*1024*1024)throw Error("请选择 12 MB 以内的图片");const{blobToDataUrl:wt}=await re(async()=>{const{blobToDataUrl:W}=await import("./useLocalBackHandler-Dj9gybmZ.js").then(Rt=>Rt.am);return{blobToDataUrl:W}},__vite__mapDeps([3,4,1,5])),xt=await wt(y);v(W=>{var Rt;return{...W,parts:{...W.parts,background:{image:xt,style:((Rt=W.parts.background)==null?void 0:Rt.style)||"plain"}}}})}catch(wt){Ct(wt instanceof Error?wt.message:"图片读取失败")}}})]}),N==="profile"&&t.jsxs("details",{children:[t.jsx("summary",{children:"名片选择器"}),t.jsx("code",{style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"},children:Eo.join(`
`)})]}),t.jsx(Zn,{disabled:nt,"aria-label":`${(aa=za.find(([p])=>p===N))==null?void 0:aa[1]} CSS`,spellCheck:!1,value:Nt,onChange:sa,placeholder:N==="psyche"?".sully-psyche-card { }":N==="background"?".sully-chat-root { background: #f5f5f5; }":"在这里编写或粘贴 CSS"}),N==="whitebox"&&t.jsxs("label",{children:["追加 CSS",t.jsx("textarea",{disabled:nt,"aria-label":"追加 CSS",spellCheck:!1,value:x,onChange:p=>U(p.target.value)})]})]})]})]},N),j.credit&&t.jsxs("p",{children:["来源署名：",j.credit]}),Mt&&t.jsx("p",{role:"alert",children:Mt}),na&&t.jsx("p",{role:"status",children:na})]})]}),!f&&tt&&t.jsx(Jn,{getUsage:e,entries:r,busy:nt,error:Mt,onClose:()=>H(!1),onChoose:p=>void La(p),onDelete:Y,onSave:()=>X(!0)}),J&&t.jsx(_a,{title:"删除这套搭配？",confirm:"删除",danger:!0,onClose:()=>Y(null),onConfirm:async()=>{await Jr(J.id),await(o==null?void 0:o())},children:t.jsx("p",{children:"只移除搭配收藏，已应用的效果和各部件原件会保留。"})}),g&&t.jsxs(_a,{title:"保存当前搭配",confirm:"保存到搭配栏",onClose:()=>X(!1),onConfirm:async()=>{if(!fa(j))throw Error("作者禁止二改");if(!h.name.trim())throw Error("请填写搭配名称");const p={...Wt,name:h.name.trim()};await Ga(p,Pa(j),void 0,"outfit"),zt("save","outfit"),await(o==null?void 0:o()),It("已保存到搭配栏")},children:[t.jsx("p",{children:"保存这次组合，下次可以整套应用。"}),t.jsxs("label",{children:["搭配名称",t.jsx("input",{"aria-label":"搭配名称",maxLength:60,value:h.name,onChange:p=>v({...h,name:p.target.value})})]})]}),Ot&&t.jsx(ho,{preset:Fe({...h,name:"当前心象"},"psyche"),origin:j,theme:E,sources:b,maker:"psyche",onOpenWorkshop:C,onClose:()=>T(!1),onSaved:p=>{v(y=>({...y,parts:{...y.parts,...y.parts.css?{css:Ba(y.parts.css,["psyche"])}:{},psyche:p.parts.psyche}})),T(!1),et(null),o==null||o().catch(()=>Ct("心象已保存，预设库刷新失败，请重新打开。")),It("心象已保存到预设库；应用搭配后更新角色。")}}),st&&t.jsx("div",{className:"decoration-shelf-overlay",children:t.jsxs("section",{role:"dialog","aria-modal":"true","aria-label":"选择搭配预设",children:[t.jsxs("header",{children:[t.jsx("strong",{children:(V=za.find(([p])=>p===st))==null?void 0:V[1]}),t.jsx("button",{disabled:nt,onClick:()=>et(null),children:"关闭"})]}),!f&&st==="avatar"&&t.jsx("div",{className:"decoration-avatar-target",role:"group","aria-label":"头像框给谁用",children:Xe.map(([p,y])=>t.jsx("button",{type:"button",disabled:nt,"aria-pressed":z===p,onClick:()=>O(p),children:y},p))}),!f&&st==="psyche"&&t.jsx("button",{disabled:nt||Yt,onClick:()=>T(!0),children:"编辑并另存当前心象"}),t.jsx("input",{type:"search","aria-label":"搜索搭配预设",placeholder:"搜索预设名称",value:va,onChange:p=>{ma(p.target.value),yt(0)}}),t.jsxs("div",{className:"decoration-shelf-results decoration-shelf-grid",children:[la.slice(_t*8,_t*8+8).map(p=>t.jsx(uo,{getUsage:e,entry:p,category:st,disabled:nt,onChoose:()=>{$a(p)}},p.id)),!la.length&&t.jsx("p",{children:"暂无对应预设，请先在装扮库导入或保存。"})]}),Mt&&t.jsx("p",{role:"alert",children:Mt}),t.jsxs("footer",{children:[t.jsx("button",{disabled:nt||_t===0,onClick:()=>yt(_t-1),children:"上一页"}),t.jsxs("span",{children:[_t+1," / ",St]}),t.jsx("button",{disabled:nt||_t+1>=St,onClick:()=>yt(_t+1),children:"下一页"})]})]})})]}),document.body)}const o2=n.lazy(()=>re(()=>import("./BeautyCatalog-A4ILjCjG.js"),__vite__mapDeps([14,1,3,4,5,2,6,7,8,9,10,11,12,13,15,16]))),n2=n.lazy(()=>re(()=>import("./BubbleMaker-ma2mI1dn.js"),__vite__mapDeps([17,4,1,15,9,3,5,2,6,7,8,10,11,18,12,13,16]))),De=(e,r,o)=>jt({format:"sullyos-chat-decoration",version:1,name:r,parts:{[e]:o||{preset:"original"}}});function s2({presets:e,onExport:r,onImport:o,onBusyChange:s,onBack:i,targetCharacterId:c,onCustomize:w,onApplied:E,onCollaborationApplied:b,createDraft:C,onOpenWorkshop:M,initialMaker:B,initialCategory:A,onTrial:f,trialActive:d}){var dr,pr,ur,hr;const{characters:m,activeCharacterId:h,theme:v,updateTheme:x,customIcons:U,setCustomIcon:q,deleteAppearancePreset:$,removeCustomTheme:k,replaceAppearancePreset:G,customThemes:z=[],applyAppearancePreset:O,addCustomTheme:Q,updateCharacter:Z,setActiveCharacterId:tt,openApp:H,closeApp:J}=Fo(),Y=c||A==="date"||A==="story"||A==="collaboration"?"chat":"appearance",S=n.useRef(!1);n.useEffect(()=>{S.current||(S.current=!0,zt("library",Y==="chat"?"chat":"appearance"),B&&zt("maker",B))},[]);const I=Ho()!==null,[g,X]=n.useState(()=>!B&&c&&Mn()?0:null),dt=()=>{Nn(),X(null)},[it,Ot]=n.useState(null),[T,N]=n.useState(null),[Zt,st]=n.useState(c||h||((dr=m[0])==null?void 0:dr.id)||""),et=m.find(a=>a.id===Zt),[va,ma]=n.useState();n.useEffect(()=>{let a=!0;return ve.loadSettings().then(u=>{a&&ma(Ia(u))}).catch(()=>{}),()=>{a=!1}},[]);const wa=async a=>{const u={...Ia(a),customCss:await Ao(a.customCss)};await ve.applyAppearance(u),ma(u),b==null||b(u)},yt=n.useMemo(()=>fn(v,et,[...z,...Object.values(Vt)].find(a=>a.id===((et==null?void 0:et.bubbleStyle)||v.chatDefaultBubbleStyle||"default"))||Vt.default,U,void 0,va),[v,et,z,U,va]),[ka,Bt]=n.useState("both");n.useEffect(()=>{(T==null?void 0:T.kind)==="chat-decoration"&&Bt(me(T.preset.parts.css||""))},[T]);const[nt,Et]=n.useState(!1),[Mt,Ct]=n.useState(!1),[na,It]=n.useState(""),[j,Yt]=n.useState(()=>A||B||(c?"all":$o()||"all")),[Da,Nt]=n.useState(!1),[sa,Wt]=n.useState("file"),[Ra,Kt]=n.useState(""),[ja,$a]=n.useState(null),[la,St]=n.useState({}),[_t,La]=n.useState(),[ia,Oa]=n.useState(()=>{try{return JSON.parse(localStorage.getItem("sully-beauty-author-defaults-v1")||"{}").credit||""}catch{return""}}),[ct,gt]=n.useState(()=>Vo()?"receive":"library");n.useEffect(()=>{en(),c||rn()},[]);const[xa,Ea]=n.useState([]),[Sa,ga]=n.useState([]);n.useEffect(()=>{let a=!0;return So(At).then(u=>{a&&Array.isArray(u)&&ga(u.filter(P=>typeof P.code=="string").map(P=>jt({format:"sullyos-chat-decoration",version:1,name:P.name||"白框预设",parts:{css:P.code}})))}).catch(()=>V("旧版白框预设读取失败")),()=>{a=!1}},[]);const[ht,mt]=n.useState(!1),[aa,V]=n.useState(""),[p,y]=n.useState(""),vt=async()=>{mt(!0),s(!0),V("");try{if(j==="collaboration")await wa(Ia({})),await At.saveAsset("decoration_global_collaboration","");else if(j==="story")await x({storyAppearance:{preset:"none"}});else if(j==="date"&&et)await Z(et.id,{dateAppearance:{preset:"none"}});else if(j==="schedule")await x({scheduleCardAppearance:{preset:"original",customCss:""}});else if(j==="journal")await x({journalAppearance:{preset:"original",customCss:""}});else if(j==="appearance"){await x({...Uo,wallpaper:Wo,skin:"default",darkMode:!1,launcherWidgets:{},desktopDecorations:[],customFont:"",preserveCustomIconOutlines:!1,nowPlayingWidgetLight:!0});for(const a of Object.keys(U))await q(a,void 0)}else if(et){const a=[...z,...Object.values(Vt)].find(D=>D.id===(et.bubbleStyle||v.chatDefaultBubbleStyle||"default"))||Vt.default,u=On(j,et,v,a);u.bubble&&(await Q(u.bubble),await Ha("bubble-"+u.bubble.id,Pa(await $t("bubble-"+a.id)))),await Z(et.id,u.character);const P=await At.getAsset("decoration_slots_"+et.id);if(P){const D=JSON.parse(P);j==="avatar"?(delete D["css:avatar"],delete D["css:avatar:user"],delete D["css:avatar:ai"]):j==="background"?(delete D.background,delete D["css:background"]):j==="whitebox"?(delete D.css,delete D.layout,delete D["css:avatar"],delete D["css:avatar:user"],delete D["css:avatar:ai"],delete D["css:background"]):delete D[j],await At.saveAsset("decoration_slots_"+et.id,JSON.stringify(D)),Object.keys(D).length||await At.saveAsset("decoration_applied_"+et.id,"")}else j==="whitebox"&&await At.saveAsset("decoration_applied_"+et.id,"")}y("已恢复本分类默认样式")}catch(a){V(a instanceof Error?a.message:"恢复失败，请重试")}finally{mt(!1),s(!1)}},[wt,xt]=n.useState(!1),[W,Rt]=n.useState(null),[kt,Aa]=n.useState(null),[_,R]=n.useState(null),[F,rt]=n.useState(()=>B?{preset:yr(B),origin:{kind:"self"},maker:B}:null),Pt=a=>{zt("maker",a),rt({preset:yr(a),origin:{kind:"self"},maker:a})},pt=async()=>Ea(await Ne()),ft=async a=>{mt(!0),s(!0),V("");try{const u=await a.attributionKey(),P=await $t(u);if(!fa(P))throw Error("作者禁止二改，这份作品已锁定编辑");if(a.kind==="appearance"){R({entry:a,name:a.name,origin:P,useCurrent:!1});return}const D=jt(await(a.readLocal||a.read)()),lt=ze(D).filter(bt=>bt!=="chat"),ot=lt.length===1?lt[0]:"whitebox";rt({preset:Fe(D,ot),origin:P,originalKey:a.id.startsWith("local-chat-")?u:void 0,originalEntryId:a.id,maker:ot})}catch(u){V(u instanceof Error?u.message:"无法打开编辑")}finally{mt(!1),s(!1)}},ya=async()=>{mt(!0),V("");try{if(!et)throw Error("请先选择角色");const a=await At.getAsset("decoration_applied_"+Zt),u=await At.getAsset("decoration_slots_"+Zt),P=u?JSON.parse(u):null,D=P?Object.fromEntries(await Promise.all(Object.entries(P).flatMap(([ut,Lt])=>(ut==="css:avatar"?["avatar:user","avatar:ai"]:ut.startsWith("css:avatar:")?["avatar:"+ut.slice(11)]:ut==="css:background"?["background:css"]:[ut]).map(async ra=>[ra,await $t(Lt)])))):void 0,lt=D!==void 0?Kr(Object.values(D)):a?await $t(a):{kind:"self"},ot=et.bubbleStyle||v.chatDefaultBubbleStyle||"default",bt=await Qo(`${et.name}的搭配`,v,et,z.find(ut=>ut.id===ot)||Vt[ot]||Vt.default);rt({preset:bt,origin:lt,initialOrigins:D}),g!==null&&X(2)}catch(a){V(a instanceof Error?a.message:"无法创建草稿")}finally{mt(!1)}},l=async a=>{var u;mt(!0),s(!0),V(""),Et(!1),It("");try{if(a.size>40*1024*1024)throw Error("文件超过 40 MB，请精简素材后重试");const P=new Uint8Array(await a.arrayBuffer()),D=Zo(P)&&Yo(P)?Ko(P):null;if((D==null?void 0:D.metadata.kind)==="appearance"){const ra=await o(new File([new Uint8Array(D.payload)],D.metadata.fileName,{type:D.metadata.mimeType}));N({kind:"appearance",id:ra,name:D.metadata.title}),zt("import","image");return}const lt=D?new TextDecoder().decode(D.payload):/\.(css|txt)$/i.test(a.name)?await a.text():null;if(lt&&ln(lt)){La({text:lt,name:(D==null?void 0:D.metadata.title)||a.name.replace(/\.[^.]+$/,"")}),gt("receive");return}const ot=D?new TextDecoder().decode(D.payload):/\.(json|txt|css)$/i.test(a.name)?await a.text():null;if(ot&&Zr(ot)){La({text:ot,name:"旧版白框合集"}),gt("receive");return}const bt=/\.json$/i.test(a.name)&&((u=JSON.parse(await a.text()))==null?void 0:u.type)==="sully_appearance_preset";if(/\.zip$/i.test(a.name)||bt){const ra=await o(a);N({kind:"appearance",id:ra,name:a.name}),zt("import","file");return}const ut=await Jo(a),Lt=ut.kind==="preset"?ut.preset:{format:"sullyos-chat-decoration",version:1,name:ut.name,parts:{background:{image:ut.image,style:"plain"}}};let qt={kind:"imported"};if(D||/\.json$/i.test(a.name))try{qt=un(JSON.parse(D?new TextDecoder().decode(D.payload):await a.text()))}catch{}await Ga(Lt,qt),await pt(),N({kind:"chat-decoration",preset:Lt,name:Lt.name}),zt("import",D?"image":"file")}catch(P){V(P instanceof Error?P.message:"导入失败")}finally{mt(!1),s(!1)}},L=async(a,u=!1,P=!1,D={})=>{var lt,ot;mt(!0),s(!0),V("");try{const bt=await $t(await a.attributionKey());if(bt.allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能导出分享");const ut=bt.credit||ia.trim();if(!ut)throw Error("请先填写分享署名");const Lt={kind:bt.kind,credit:ut,allowRemix:bt.allowRemix,allowRedistribute:bt.allowRedistribute};let qt,ra=".json";if(P){const Ut=jt(await a.read()),oa=((lt=a.categories)==null?void 0:lt.filter(K=>K!=="chat")[0])||"whitebox",ua=Te(Ut,oa);if(!(ua!=null&&ua.trim()))throw Error("这份装扮没有可单独复制的 CSS，请使用文件或图片分享");await navigator.clipboard.writeText(cn(ua,{...Lt,name:a.name,category:oa,...oa==="date"||oa==="story"?{readingPreset:(ot=Ut.parts[oa])==null?void 0:ot.preset}:{}})),y("已复制带署名的 CSS（仅样式，完整素材请用文件分享）"),zt("share","css");return}if(a.kind==="appearance"){const{default:Ut}=await re(async()=>{const{default:Ca}=await import("./vendor-lUNr8COU.js").then(Ta=>Ta.j);return{default:Ca}},__vite__mapDeps([7,1,4])),oa=await Ut.loadAsync(await r(a.id)),ua=oa.file("preset.json");if(!ua)throw Error("主题文件缺少预设信息");const K=Xa(JSON.parse(await ua.async("string")),D);oa.file("preset.json",JSON.stringify({...K,beautyOrigin:Lt})),qt=await oa.generateAsync({type:"blob"}),ra=".zip"}else qt=JSON.stringify({...await ne(jt(Xa(await a.read(),D))),beautyOrigin:Lt},null,2);zt("share",u?"image":"file"),await Xo({blob:typeof qt=="string"?new Blob([qt],{type:"application/json"}):qt,fileName:tn(a.name)+ra,...u?{card:{kind:a.kind==="appearance"?"appearance":"chat-decoration",title:a.name,author:ut,restrictions:bt.allowRemix===!1?"禁止二改":void 0}}:{}})}catch(bt){V(bt instanceof Error?bt.message:"导出失败")}finally{mt(!1),s(!1)}};n.useEffect(()=>{let a=!0;return Ne().then(u=>{a&&Ea(u)}).catch(()=>{a&&V("美化预设读取失败，请重新打开此页。")}),()=>{a=!1}},[]);const at=async(a,u)=>{if(It(""),u.kind==="appearance"){const D=await o(new File([JSON.stringify(a)],"beauty-preset.json",{type:"application/json"}));await an(D,u),Yt(c?"all":"appearance"),N({kind:"appearance",id:D,name:a.name});return}const P=jt(a);await Ga(P,{kind:"imported",share:u}),await pt(),Yt("all"),Et(!1),N({kind:"chat-decoration",preset:P,name:P.name})},Gt=(a,u,P,D)=>{const lt=Object.keys(a.parts),ot=[...z,...Object.values(Vt)];return Tn(a,lt,u,v,ot,P,bt=>z.some(ut=>ut.id===bt)?$t("bubble-"+bt):Promise.resolve({kind:"builtin"}),D)},Dt=async(a,u,P,D)=>{var ra;const lt=ce(a)&&!Se(a)?Cr(a,D):a,ot=await Na(a),bt=Object.keys(a.parts),{prepared:ut,bubbles:Lt,bubbleOrigins:qt}=await Gt(lt,u,P,"apply");for(const Ut of Lt)await Q(Ut),await Ha("bubble-"+Ut.id,qt.get(Ut.id)||P);for(const{character:Ut,changes:oa}of ut){await Z(Ut.id,oa.character),await At.saveAsset("decoration_applied_"+Ut.id,ot);const ua=await At.getAsset("decoration_slots_"+Ut.id),K=ua?JSON.parse(ua):{},Ca=lt.parts.css,Ta=Ca?[...Ca.matchAll(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g)]:[],vo=Ca?Ca.replace(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g,"").trim():"",wo=!!!(lt.parts.layout||vo||Object.keys(lt.parts).filter(Fa=>Fa!=="css").length>1)&&Ta.length>0;for(const Fa of bt)if(Fa==="css"&&wo){if(Ta.some(Qt=>Qt[1]==="background")&&(K["css:background"]=ot),Ta.some(Qt=>Qt[1]==="avatar")){const Qt=ae(Ca);Qt.shared?(K["css:avatar:user"]=ot,K["css:avatar:ai"]=ot,delete K["css:avatar"]):(K["css:avatar"]&&(K["css:avatar:user"]??(K["css:avatar:user"]=K["css:avatar"]),K["css:avatar:ai"]??(K["css:avatar:ai"]=K["css:avatar"]),delete K["css:avatar"]),Qt.user&&(K["css:avatar:user"]=ot),Qt.ai&&(K["css:avatar:ai"]=ot))}}else{if(K[Fa]=ot,Fa==="css"){const Qt=ee(Ca||"");if(K["css:avatar"]){for(const Ma of["user","ai"])K[ra="css:avatar:"+Ma]??(K[ra]=K["css:avatar"]);delete K["css:avatar"]}lt.parts.layout&&lt.parts.bubbles&&Ta.some(Ma=>Ma[1]==="avatar")&&(delete K["css:avatar:user"],delete K["css:avatar:ai"]);for(const Ma of Qt)Ma.startsWith("avatar:")?K["css:"+Ma]=ot:Ma==="background"?(K["css:background"]=ot,K.background=ot):K[Ma]=ot}if(Fa==="background"&&!Ta.some(Qt=>Qt[1]==="background")&&!ee(Ca||"").has("background")&&delete K["css:background"],Fa==="bubbles"&&!lt.parts.css&&!lt.parts.layout&&lt.parts.bubbles)for(const Qt of["user","ai"])lt.parts.bubbles[Qt].avatarDecoration&&(K["css:avatar"]&&(K["css:avatar:user"]??(K["css:avatar:user"]=K["css:avatar"]),K["css:avatar:ai"]??(K["css:avatar:ai"]=K["css:avatar"]),delete K["css:avatar"]),delete K["css:avatar:"+Qt])}await At.saveAsset("decoration_slots_"+Ut.id,JSON.stringify(K)),await Ae(ot,"chat:"+Ut.id)}},ca=n.useRef({characters:m,applyToCharacters:Dt});ca.current={characters:m,applyToCharacters:Dt};const ea=n.useRef(!1);n.useEffect(()=>(ea.current=!0,()=>{ea.current=!1}),[]);const ar=f?{active:!!d,start:async(a,u,P)=>{if(!f||!et)throw Error("请选择试用角色");const D=me(a.parts.css||""),lt=ce(a)&&!Se(a)?Cr(a,D):a,{prepared:ot,bubbles:bt}=await Gt(lt,[et],u,"trial");if(!ea.current)return;const ut=ot[0].changes.character;f({characterId:et.id,patch:ut,bubble:bt.find(Lt=>Lt.id===ut.bubbleStyle),showProfile:!!a.parts.profile&&Object.keys(a.parts).length===1,commit:async()=>{await(P==null?void 0:P());const Lt=ca.current.characters.find(qt=>qt.id===et.id);if(!Lt||!ea.current)throw Error("试用角色已切换，请重新打开预览");await Ha(await Na(a),u),await ca.current.applyToCharacters(a,[Lt],u,D),zt("apply","chat")}})}}:null,fo=async()=>{if(!(!T||Mt)){Ct(!0),s(!0),It("");try{if(T.kind==="appearance")await O(T.id),E==null||E(),J();else if(T.preset.parts.collaboration){await wa(T.preset.parts.collaboration);const a=await Na(T.preset);await At.saveAsset("decoration_global_collaboration",a),await Ae(a,"collaboration"),y("已应用到协同工作，所有协同窗口共用此外观")}else if(T.preset.parts.story)await x({storyAppearance:{...T.preset.parts.story,name:T.name}}),y("已应用剧情界面美化");else if(se(T.preset)){const a=jt(T.preset).parts;await x({...a.schedule?{scheduleCardAppearance:a.schedule}:{},...a.journal?{journalAppearance:a.journal}:{}});const u=await Na(T.preset);for(const P of["schedule","journal"])a[P]&&(await At.saveAsset("decoration_global_"+P,u),await Ae(u,"appearance:"+P));y("已同步全局 App 样式，内容保持不变")}else{const a=nt?m:m.filter(P=>P.id===Zt);if(!a.length)throw Error("请选择要应用的角色");const u=await $t(await Na(T.preset));await Dt(T.preset,a,u,ka),y(nt?`已应用到全部 ${a.length} 个角色`:`已应用给 ${a[0].name}`)}T.kind==="chat-decoration"&&T.builtinSilverHalo&&pe("应用内置银晕白框"),zt("apply",T.kind==="appearance"?"appearance":T.preset.parts.collaboration?"collaboration":se(T.preset)?T.preset.parts.schedule?"schedule":"journal":"chat"),N(null)}catch(a){It(a instanceof Error?a.message:"应用失败，请重试")}finally{Ct(!1),s(!1)}}},oe=[...e.map(a=>({id:a.id,bindingId:a.id,name:a.name,kind:"appearance",categories:["appearance"],contents:"作者保存的桌面主题与搭配",revision:a,attributionKey:async()=>a.id,read:async()=>Vr(new File([await r(a.id)],"preset.zip"),"appearance")})),...xa.map(a=>({id:a._libraryId,bindingId:a._libraryId,name:a.name,kind:"chat-decoration",categories:ze(a),contents:zr(a),revision:a,attributionKey:async()=>a._libraryId,readLocal:async()=>a,read:async()=>ne(a),readCurrent:async()=>{const u=(await Ne()).find(P=>P._libraryId===a._libraryId);if(!u)throw Error("原装扮已删除");return ne(u)}})),...Sa.map((a,u)=>({id:`legacy-${u}`,name:a.name,kind:"chat-decoration",categories:ze(a),contents:zr(a),revision:a,attributionKey:()=>Na(a),read:async()=>a})),...z.map(a=>({id:"bubble-"+a.id,bindingId:"bubble-"+a.id,name:a.name,kind:"chat-decoration",categories:["bubbles"],contents:"聊天气泡",revision:a,attributionKey:async()=>"bubble-"+a.id,read:()=>Re(a)}))],ge=Sn.map(a=>({id:a.id,name:a.name,kind:"chat-decoration",categories:["chat","whitebox"],contents:"完整聊天装扮 · 布局、气泡、背景与心象",attributionKey:async()=>"",read:async()=>a.read()})),er=Object.values(Vt).map(a=>({id:"builtin-bubble-"+a.id,name:a.name,kind:"chat-decoration",categories:["bubbles"],contents:"聊天气泡",attributionKey:async()=>"",read:async()=>jt({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{bubbles:structuredClone(a)}})})),rr=[{src:"none",label:"静音（默认）"},...Object.entries(Io).map(([a,u])=>({src:a,label:u.label}))].map(a=>({id:"builtin-sound-"+a.src,name:a.label,kind:"chat-decoration",categories:["sound"],contents:"消息提示音",attributionKey:async()=>"",read:async()=>jt({format:"sullyos-chat-decoration",version:1,name:a.label,parts:{sound:{src:a.src,volume:.6}}})})),bo=Go.map(a=>({id:a.id,name:a.name,kind:"appearance",categories:["appearance"],contents:"紫色星光壁纸、桌面图标与小组件，含彼方和热点图标",attributionKey:async()=>"",read:async()=>structuredClone(a)})),or=Rn.map(({id:a,name:u,customCss:P})=>({id:"profile-"+a,name:u,kind:"chat-decoration",categories:["profile"],contents:"角色名片",attributionKey:async()=>"",read:async()=>jt({format:"sullyos-chat-decoration",version:1,name:u,parts:{profile:{customCss:P}}})})),nr=Ln.filter(a=>a.id!=="custom").map(a=>({id:"psyche-"+a.id,name:a.name,kind:"chat-decoration",categories:["psyche"],contents:a.sub,attributionKey:async()=>"",read:async()=>({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{psyche:{styleId:a.id,customCss:""}}})})),ye=oe,Ce=new Set(xa.filter(a=>a._collection==="outfit").map(a=>a._libraryId)),mo=oe.filter(a=>Ce.has(a.id)),xo=oe.filter(a=>!Ce.has(a.id)&&Be(a.categories,Y)),go=Gr.map(a=>({id:"collaboration-"+a.id,name:a.label,kind:"chat-decoration",categories:["collaboration"],contents:a.caption,attributionKey:async()=>"",read:async()=>({format:"sullyos-chat-decoration",version:1,name:a.label,parts:{collaboration:Ia({uiTheme:a.id})}})})),sr=["date","story"].flatMap(a=>qr.filter(u=>u.id!=="none").map(u=>({id:a+"-"+u.id,name:u.name,kind:"chat-decoration",categories:[a],contents:u.description,attributionKey:async()=>"",read:async()=>jt({format:"sullyos-chat-decoration",version:1,name:u.name,parts:{[a]:{preset:u.id}}})}))),lr=[...Qr.map(a=>({id:"schedule-"+a.id,name:a.name,kind:"chat-decoration",categories:["schedule"],contents:"日程表（全局）",attributionKey:async()=>"",read:async()=>De("schedule",a.name,{preset:a.id})})),...Ur.map(a=>({id:"journal-"+a.id,name:a.name,kind:"chat-decoration",categories:["journal"],contents:"交换日记",attributionKey:async()=>"",read:async()=>De("journal",a.name,{preset:a.id})}))],ir=xo.filter(a=>j==="all"||a.categories.includes(j)),da=ye.find(a=>a.id===Ra),pa=async a=>{mt(!0),s(!0),V("");try{if(a.kind==="appearance")await O(a.id),zt("apply","appearance"),J();else{const u=jt(await(a.readLocal||a.read)());if(a.attributionKey){const P=await a.attributionKey(),D=await Na(u);P!==D&&await Ha(D,await $t(P))}It(""),Et(!1),N({kind:"chat-decoration",preset:u,name:u.name,builtinSilverHalo:ge.includes(a)&&a.id==="builtin-silver-halo"})}}catch(u){V(u instanceof Error?u.message:"应用失败，请重试")}finally{mt(!1),s(!1)}},yo=async a=>{mt(!0),s(!0),V(""),y("");try{const u=await $t(await a.attributionKey());if(u.kind!=="imported"||!u.share)throw Error("只有码导入的原件可以检查更新");const P=await ta(`/shares/${u.share.code}`);if(P.kind!==a.kind||P.code!==u.share.code)throw Error("更新来源不匹配");if(P.revision===u.share.revision){y("已经是最新审核通过的版本。");return}Aa({entry:a,share:P,previous:u.share.revision})}catch(u){V(u instanceof Error?u.message:"检查更新失败")}finally{mt(!1),s(!1)}},Co=async a=>{if(a.kind==="appearance")await $(a.id);else if(a.id.startsWith("local-chat-"))await Jr(a.id),await pt();else if(a.id.startsWith("bubble-"))await k(a.id.slice(7));else if(a.id.startsWith("legacy-")){const u=Number(a.id.slice(7)),P=await At.getAssetRaw("chrome_css_presets"),D=Array.isArray(P)?P:JSON.parse(localStorage.getItem("sully_chrome_css_presets_v1")||"[]"),ot=D.filter(ut=>typeof ut.code=="string")[u];if(!ot||ot.code!==jt(await a.read()).parts.css)throw Error("预设列表已变化，请重新打开后删除");const bt=D.filter(ut=>ut!==ot);await At.saveAssetRaw("chrome_css_presets",bt),localStorage.setItem("sully_chrome_css_presets_v1",JSON.stringify(bt)),ga(ut=>ut.filter((Lt,qt)=>qt!==u))}y("已从本机收藏删除。")},cr=()=>{if(!(ht||Mt)){if(wt){xt(!1);return}if(W){Rt(null);return}if(kt){Aa(null);return}if(_){R(null);return}if(it){Ot(null);return}if(T){N(null);return}if(F){rt(null),(g===2||g===3)&&X(4);return}if(Da){Nt(!1);return}if(ct!=="library"){gt("library"),(g===5||g===7)&&X(6);return}(i||J)()}};return qa(()=>(cr(),!0),20),ct==="catalog"?t.jsx(He.Provider,{value:ar,children:t.jsx(n.Suspense,{fallback:t.jsx("p",{role:"status",className:"text-slate-700 p-4",children:"正在打开装扮库…"}),children:t.jsx(o2,{initialCategory:j,onBack:()=>gt("library"),onReceive:async(a,u)=>{await at(a,u),gt("library")}})})}):t.jsx(He.Provider,{value:ar,children:t.jsxs("div",{className:"beauty-wardrobe",children:[t.jsxs("div",{className:"wardrobe-navigation",children:[t.jsxs("header",{className:"wardrobe-topline",children:[t.jsx("button",{className:"wardrobe-back",disabled:ht||Mt,"aria-label":ct==="library"?A==="collaboration"?"返回协同设置":c?"返回聊天":"返回外观设置":"返回我的装扮",onClick:cr,children:t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"m15 4-8 8 8 8"})})}),t.jsx("h2",{children:ct==="library"?A==="collaboration"?"协同工作装扮":Y==="chat"?"聊天装扮":"外观装扮":ct==="receive"?"导入装扮":"分享装扮"}),t.jsx("div",{className:"wardrobe-header-actions",children:ct==="library"&&t.jsxs(t.Fragment,{children:[t.jsx("button",{disabled:ht,"aria-label":"搜索本机装扮",onClick:()=>{gt("library"),Nt(a=>!a)},children:t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[t.jsx("circle",{cx:"10.5",cy:"10.5",r:"7.5"}),t.jsx("path",{d:"m16 16 5 5"})]})}),c&&t.jsx("button",{disabled:ht||!et,"data-dress-guide":"mine","aria-label":"我 · 当前搭配",onClick:()=>void ya(),children:t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[t.jsx("circle",{cx:"12",cy:"7",r:"4"}),t.jsx("path",{d:"M3 21v-2c0-4 4-6 9-6s9 2 9 6v2z"})]})})]})})]}),ct==="library"&&t.jsx("div",{className:"wardrobe-categories","aria-label":"按用途浏览本机装扮",children:Va.filter(([a])=>a==="all"||a!=="chat"&&Be([a],Y)).map(([a,u])=>t.jsx("button",{disabled:ht,"aria-pressed":j===a,onClick:P=>{Yt(a),P.currentTarget.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})},children:u},a))})]}),t.jsxs("div",{className:"wardrobe-content",children:[ct==="library"&&c&&t.jsx("div",{className:"wardrobe-character-context",children:t.jsxs("label",{children:["当前角色：",t.jsxs("select",{"aria-label":"当前角色",disabled:ht||Mt,value:Zt,onChange:a=>{st(a.target.value),y("")},children:[!m.length&&t.jsx("option",{value:"",children:"暂无角色"}),m.map(a=>t.jsx("option",{value:a.id,children:a.name},a.id))]})]})}),ct==="library"&&Y==="chat"&&t.jsxs("button",{className:"wardrobe-catalog-entry",disabled:ht,onClick:()=>{X(null),gt("catalog")},children:[t.jsxs("span",{children:["装扮库 ",t.jsx("small",{children:"测试版"})]}),t.jsx("span",{"aria-hidden":"true",children:"↗"})]}),ct==="library"&&t.jsxs("div",{className:"wardrobe-entrypoints",children:[t.jsxs("button",{"data-dress-guide":"import",disabled:ht,onClick:()=>{gt("receive"),g!==null&&X(5)},children:[t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M8 8h8v8H8z"})}),t.jsx("span",{children:"导入装扮"}),t.jsx("small",{children:"›"})]}),t.jsxs("button",{"data-dress-guide":"share",disabled:ht,onClick:()=>{gt("mine"),g!==null&&X(7)},children:[t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"M12 16V3m-5 5 5-5 5 5M5 14v6h14v-6"})}),t.jsx("span",{children:"分享装扮"}),t.jsx("small",{children:"›"})]})]}),ct==="library"&&t.jsxs("div",{className:"wardrobe-file-actions",children:[j==="collaboration"&&t.jsx("button",{disabled:ht,onClick:async()=>{mt(!0);try{const a=C?await C():{format:"sullyos-chat-decoration",version:1,name:"我的协同工作",parts:{collaboration:Ia(await ve.loadSettings())}};Ot({preset:a,key:"decoration_global_collaboration"})}catch(a){V(a.message)}finally{mt(!1)}},children:"保存当前样式"}),j!=="all"&&j!=="chat"&&t.jsx("button",{disabled:ht||Mt||!!c&&!et,onClick:()=>xt(!0),children:"恢复默认"}),!c&&(j==="schedule"||j==="journal")&&t.jsx("button",{disabled:ht,onClick:()=>Ot({preset:De(j,"我的"+(j==="schedule"?"日程表":"交换日记"),j==="schedule"?v.scheduleCardAppearance:v.journalAppearance),key:"decoration_global_"+j}),children:"保存当前样式"}),fe.filter(([a])=>a===j&&Be([a],Y)).map(([a,u])=>t.jsxs("button",{disabled:ht,onClick:()=>Pt(a),children:[u,"制作器 ＋"]},a))]}),aa&&t.jsx("p",{role:"alert",className:"text-sm text-red-600",children:aa}),p&&t.jsx("p",{role:"status",children:p}),ct==="library"&&t.jsx("fieldset",{"data-dress-guide":"collection",disabled:ht,className:"border-0 p-0 m-0 min-w-0",children:!(["bubbles","psyche","profile","schedule","journal","date","story"].includes(j)&&ir.length===0)&&t.jsx(ha,{getUsage:yt,searchOpen:Da,title:j==="all"?"我的收藏":(pr=Va.find(([a])=>a===j))==null?void 0:pr[1],entries:ir,onEdit:ft,onDelete:Rt,onUpdate:yo,onShare:a=>{Kt(a.id),gt("mine")},onExport:a=>L(a),onApply:a=>{pa(a)}},j)}),ct==="receive"&&t.jsx("div",{"data-dress-guide":"import-page",children:t.jsx(Bn,{initialCss:_t,initialCategory:j==="profile"||j==="collaboration"||j==="date"||j==="story"?j:void 0,busy:ht,onFile:a=>{l(a)},onCssBatch:async a=>{await dn(a),zt("import","css"),await pt(),y(`已导入 ${a.length} 份白框，请到收藏中选择应用`)},onCss:async(a,u)=>{await Ga(a,u),zt("import","css"),await pt(),N({kind:"chat-decoration",preset:a,name:a.name}),Et(!1)},codePanel:t.jsx(Tr,{surface:"receive",kind:"appearance",unified:!0,embedded:!0,defaultOpen:!0,initialTab:"receive",sources:[],onBusyChange:a=>{mt(a),s(a)},onReceive:at,receivedMessage:"已保存到本机预设，可选择立即应用。"},"receiver")},_t==null?void 0:_t.text)}),(ct==="mine"||ct==="submit")&&t.jsxs("section",{"data-dress-guide":"share-page",className:"wardrobe-share-hub",children:[t.jsx("nav",{className:"wardrobe-share-methods","aria-label":"分享方式",children:[["file","文件分享"],["image","图片分享"],["code","码分享"]].map(([a,u])=>t.jsx("button",{disabled:ht,"aria-pressed":sa===a,onClick:()=>Wt(a),children:u},a))}),sa==="code"?t.jsx(Tr,{surface:"author",kind:"appearance",unified:!0,embedded:!0,defaultOpen:!0,initialTab:"submit",initialSource:Ra||void 0,onBusyChange:a=>{mt(a),s(a)},sources:ye.map(a=>({...a,beforeSubmit:async()=>{if((await $t(await a.attributionKey())).allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能投稿分享")}})),onReceive:at},"author"):t.jsxs("fieldset",{disabled:ht,className:"beauty-share-panel",children:[t.jsx("p",{children:sa==="image"?"制作可导入的分享图片，沿用原来的分享卡形式。":"导出预设原文件，接收方可直接导入。"}),t.jsx(so,{allowFile:!1,sources:ye,source:Ra,file:null,kind:(da==null?void 0:da.kind)||"chat-decoration",onSource:Kt,onFile:()=>{},onPreview:a=>{$a(a),St({})}}),!!ja&&t.jsx(We,{pack:ja,selection:la,onChange:St}),t.jsxs("label",{children:["分享署名",t.jsx("input",{maxLength:60,value:ia,placeholder:"填写你的作者署名；已有作者署名的作品会保留原署名",onChange:a=>Oa(a.target.value)})]}),(da==null?void 0:da.kind)==="chat-decoration"&&t.jsx("button",{disabled:ht,onClick:()=>void L(da,!1,!0),children:"复制带署名的 CSS"}),t.jsx("button",{disabled:!da||ht,onClick:()=>{da&&L(da,sa==="image",!1,la)},children:ht?"正在准备…":sa==="image"?"制作分享图片":"分享预设文件"})]})]}),ct==="library"&&j==="collaboration"&&t.jsx(ha,{getUsage:yt,entries:go,title:"内置协同主题",onEdit:ft,onApply:a=>void pa(a)}),ct==="library"&&(j==="date"||j==="story")&&t.jsx(ha,{getUsage:yt,entries:sr.filter(a=>{var u;return(u=a.categories)==null?void 0:u.includes(j)}),title:j==="date"?"内置见面美化":"内置剧情美化",onApply:a=>{pa(a)}}),ct==="library"&&!c&&(j==="schedule"||j==="journal")&&t.jsx(ha,{getUsage:yt,entries:lr.filter(a=>{var u;return(u=a.categories)==null?void 0:u.includes(j)}),title:j==="schedule"?"内置日程表":"内置日记主题",onApply:a=>{pa(a)}}),it&&t.jsxs(_a,{title:"保存当前样式",confirm:"保存到装扮收藏",onClose:()=>Ot(null),onConfirm:async()=>{if(!it.preset.name.trim())throw Error("请填写名称");const a=await At.getAsset(it.key),u=a?await $t(a):{kind:it.preset.parts.collaboration?"self":"legacy"};await Ga(it.preset,u),await pt(),y("已保存到装扮收藏")},children:[t.jsxs("label",{children:["美化名称",t.jsx("input",{value:it.preset.name,maxLength:60,onChange:a=>Ot({...it,preset:{...it.preset,name:a.target.value}})})]}),t.jsx("p",{children:"只保存样式，不包含协同任务、文件、API、日程、日记内容或角色资料。"})]}),ct==="library"&&Y==="chat"&&(j==="all"||j==="chat"||j==="whitebox")&&t.jsx(ha,{getUsage:yt,entries:ge,title:"内置白框",onEdit:ft,onApply:a=>{pa(a)}}),ct==="library"&&Y==="appearance"&&(j==="all"||j==="appearance")&&t.jsx(ha,{getUsage:yt,entries:bo,title:"内置桌面主题",onApply:a=>{pa(a)}}),ct==="library"&&Y==="chat"&&(j==="all"||j==="bubbles")&&t.jsx(ha,{getUsage:yt,entries:er,title:"内置气泡",onApply:a=>{pa(a)},onEdit:ft}),ct==="library"&&Y==="chat"&&(j==="all"||j==="sound")&&t.jsx(ha,{getUsage:yt,entries:rr,title:"内置提示音",onApply:a=>void pa(a)}),ct==="library"&&Y==="chat"&&(j==="profile"||j==="all")&&t.jsx(ha,{getUsage:yt,entries:or,title:"内置角色名片",onApply:a=>{pa(a)}}),ct==="library"&&Y==="chat"&&j==="psyche"&&t.jsx(ha,{getUsage:yt,entries:nr,title:"内置心象",onApply:a=>{pa(a)}}),ct==="library"&&t.jsxs(t.Fragment,{children:[t.jsx(qo,{}),c&&t.jsx("button",{className:"dress-guide-replay",onClick:()=>X(0),children:"再看一次使用引导"})]}),(F==null?void 0:F.maker)==="bubbles"?Qa.createPortal(t.jsx("div",{className:"decoration-bubble-maker",role:"dialog","aria-modal":"true","aria-label":"气泡制作器",children:t.jsx(n.Suspense,{fallback:t.jsx("p",{children:"正在打开气泡制作器…"}),children:t.jsx(n2,{embedded:!0,initialTheme:F.preset.parts.bubbles,onClose:()=>rt(null),onSaveTheme:async a=>{var P;const u=await ne({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{bubbles:a}});(P=F.originalEntryId)!=null&&P.startsWith("bubble-")&&["self","remix"].includes(F.origin.kind)?(await Q({...a,id:F.originalEntryId.slice(7)}),await Ha(F.originalEntryId,Pa(F.origin))):await Ga(u,Pa(F.origin),F.originalKey&&["self","remix"].includes(F.origin.kind)?F.originalKey:void 0),zt("save","bubbles"),await pt(),rt(null),N({kind:"chat-decoration",preset:u,name:u.name}),Et(!1)}})})}),document.body):F&&t.jsx(ho,{getUsage:yt,...F,outfits:mo,onOutfitsChange:pt,characterName:et==null?void 0:et.name,theme:v,sources:[...oe.filter(a=>a.kind==="chat-decoration"&&!Ce.has(a.id)),...ge,...er,...rr,...nr,...or,...lr,...sr],onOpenWorkshop:()=>Pt("bubbles"),onClose:()=>{rt(null),(g===2||g===3)&&X(4)},onApply:async(a,u)=>{await Ha(await Na(a),u),rt(null),(g===2||g===3)&&X(4),Et(!1),N({kind:"chat-decoration",preset:a,name:a.name})},onShareSaved:async a=>{await pt(),N(null),Kt(a),Wt("code"),gt("mine"),rt(null)},onSaved:a=>{rt(null),pt().catch(()=>V("预设已保存，列表刷新失败，请重新打开")),N({kind:"chat-decoration",preset:a,name:a.name}),Et(!1)}})]}),g!==null&&!I&&!(F!=null&&F.maker)&&t.jsx(An,{step:g,onSkip:dt,onNext:()=>{g===7?dt():g===5?(gt("library"),X(6)):X(g+1)}}),W&&t.jsxs(_a,{title:"删除这份装扮？",confirm:"删除",danger:!0,onClose:()=>Rt(null),onConfirm:()=>Co(W),children:[t.jsxs("p",{children:["「",W.name,"」将从本机收藏移除。"]}),t.jsxs("p",{children:[W.id.startsWith("bubble-")?"仍在使用这份气泡的角色将回到默认气泡。":"已应用的装扮会保留。","不会撤下已发布的分享码。"]})]}),kt&&t.jsxs(_a,{title:"发现新版装扮",confirm:"同意规范并更新",onClose:()=>Aa(null),onConfirm:async()=>{var lt,ot;const{entry:a,share:u,previous:P}=kt,D=await Oe(u,u.kind);if(a.kind==="appearance"){const bt=await $t(a.id);if(((lt=bt.share)==null?void 0:lt.code)!==u.code||((ot=bt.share)==null?void 0:ot.revision)!==P)throw Error("本机版本已变化，请重新检查");await G(a.id,D,{kind:"imported",share:u})}else await pn(a.id,jt(D),u,P),await pt();zt("update",a.kind==="appearance"?"appearance":"chat"),y("本机收藏已更新。当前角色的搭配保持原样，需要时可重新应用。")},children:[t.jsxs("p",{children:[kt.share.metadata.name," · ",kt.share.metadata.credit]}),t.jsx("p",{children:kt.share.metadata.message||"作者未填写更新说明。"}),t.jsxs("p",{children:[kt.share.metadata.allowRemix?"允许二改":"禁止二改"," · ",kt.share.metadata.allowRedistribute?"允许二次传播":"禁止二次传播"]}),t.jsxs("p",{children:["导出版本：",kt.share.metadata.exportVersion]}),t.jsx("p",{children:"将替换本机这份收藏，不会自动改变角色的装扮。"})]}),_&&t.jsxs(_a,{title:"编辑桌面主题",confirm:"保存预设",onClose:()=>R(null),onConfirm:async()=>{var D,lt;if(!_.name.trim())throw Error("请填写名称");const a=await _.entry.read(),u={...v};(D=u.wallpaper)!=null&&D.startsWith("blob:")&&(u.wallpaper=await At.getAsset("wallpaper")||""),(lt=u.lockWallpaper)!=null&&lt.startsWith("blob:")&&(u.lockWallpaper=await At.getAsset("lock_wallpaper")||void 0);const P={...a,name:_.name.trim(),..._.useCurrent?{theme:u}:{}};if(["self","remix"].includes(_.origin.kind))await G(_.entry.id,P,Pa(_.origin));else{const ot=await o(new File([JSON.stringify(P)],"preset.json"));await Ha(ot,Pa(_.origin))}y("桌面主题已保存。")},children:[t.jsxs("label",{children:["预设名称",t.jsx("input",{value:_.name,maxLength:60,onChange:a=>R({..._,name:a.target.value})})]}),t.jsxs("label",{children:[t.jsx("input",{type:"checkbox",checked:_.useCurrent,onChange:a=>R({..._,useCurrent:a.target.checked})}),"用当前桌面外观替换主题设置"]}),t.jsx("p",{children:["self","remix"].includes(_.origin.kind)?"保存会更新原预设，保留投稿关联。":"保存为二改副本，保留原作者的使用规范。"})]}),wt&&t.jsx(_a,{title:j==="appearance"?"恢复全部默认桌面外观？":`恢复「${((ur=Va.find(([a])=>a===j))==null?void 0:ur[1])||"本分类"}」默认样式？`,confirm:"确认恢复",danger:!0,onClose:()=>xt(!1),onConfirm:vt,children:j==="appearance"?t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"将把主题色、壁纸、字体与桌面风格还原为初始默认状态，清空全部桌面小组件与装饰贴纸，并删除所有自定义 App 图标。"}),t.jsx("p",{children:"已保存的外观预设与收藏不会被删除。"})]}):t.jsxs("p",{children:["将清除「",((hr=Va.find(([a])=>a===j))==null?void 0:hr[1])||"当前分类","」的自定义样式与覆盖设置",et&&j!=="collaboration"&&j!=="story"&&j!=="schedule"&&j!=="journal"?`（仅对 ${et.name} 生效）`:"","，不会删除已收藏的装扮预设。"]})}),T&&t.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":"beauty-apply-title",className:"fixed inset-0 z-[100] bg-black/30 flex items-center justify-center p-5",children:t.jsxs("div",{className:"bg-white rounded-2xl p-5 w-full max-w-sm shadow-xl text-slate-700",children:[t.jsx("h3",{id:"beauty-apply-title",className:"text-lg font-medium",children:"是否立即应用？"}),t.jsxs("p",{className:"text-sm mt-3 break-words",children:["应用「",T.name,"」"]}),T.kind==="appearance"?t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用后返回桌面，查看新的主题效果。"}):T.preset.parts.collaboration?t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用到所有协同窗口，只替换主题、头像样式和 CSS，任务记录与 API 配置保持不变。"}):T.preset.parts.story?t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用到剧情放映厅，不修改剧情内容或提示词。"}):se(T.preset)?t.jsxs("p",{className:"text-xs text-slate-500 mt-2",children:[T.preset.parts.schedule?"同步桌面组件及聊天内日程表的外观，不修改日程安排。":"同步交换日记 App 的外观，不修改日记内容。","已收纳到外观 App。"]}):t.jsxs(t.Fragment,{children:[t.jsxs("label",{className:"block text-sm mt-4",children:["选择应用角色",t.jsxs("select",{disabled:Mt||nt,value:Zt,onChange:a=>st(a.target.value),className:"block w-full mt-2 p-3 border rounded-xl",children:[t.jsx("option",{value:"",children:"请选择角色"}),m.map(a=>t.jsx("option",{value:a.id,children:a.name},a.id))]})]}),ce(T.preset)&&!Se(T.preset)&&t.jsxs("label",{className:"block text-sm mt-4",children:["头像框给谁用",t.jsx("select",{"aria-label":"头像框给谁用",disabled:Mt,value:ka,onChange:a=>Bt(a.target.value),className:"block w-full mt-2 p-3 border rounded-xl",children:Xe.map(([a,u])=>t.jsx("option",{value:a,children:u},a))})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx("input",{type:"checkbox",disabled:Mt,checked:nt,onChange:a=>Et(a.target.checked)}),"应用到所有角色（",m.length,"）"]}),t.jsxs("p",{className:"text-xs text-slate-500 mt-2",children:[nt?"将替换全部现有角色的对应装扮。":"只替换所选角色的对应装扮。",!m.length&&"暂无角色，可稍后创建角色再应用。"]})]}),na&&t.jsx("p",{role:"alert",className:"text-sm text-red-600 mt-3",children:na}),t.jsxs("div",{className:"flex justify-end gap-3 mt-5",children:[t.jsx("button",{disabled:Mt,onClick:()=>N(null),className:"px-3 py-2 text-sm",children:"暂不应用"}),t.jsx("button",{disabled:Mt||T.kind==="chat-decoration"&&!se(T.preset)&&!T.preset.parts.story&&!T.preset.parts.collaboration&&!Zt,onClick:fo,className:"px-4 py-2 rounded-xl bg-slate-800 text-white text-sm disabled:opacity-40",children:Mt?"正在应用…":T.kind==="appearance"?"应用并查看桌面":"立即应用"})]})]})})]})})}const v2=Object.freeze(Object.defineProperty({__proto__:null,default:s2},Symbol.toStringTag,{value:"Module"}));export{Va as B,g2 as C,de as U,s2 as a,v2 as b,Zn as c,Be as d,y2 as p,C2 as s,hn as u};
