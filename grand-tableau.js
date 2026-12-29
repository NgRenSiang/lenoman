function uiDialog(msg,ask){return new Promise(res=>{const d=document.createElement("div");d.id="uiDlg";
d.innerHTML=`<div role="dialog"><p>${escapeHtml(msg)}</p><div class="gt-bar" style="justify-content:flex-end">${ask?'<button class="btn btn-sm">取消</button>':''}<button class="btn btn-sm">确定</button></div></div>`;
const b=d.querySelectorAll("button");b.forEach((x,i)=>x.onclick=()=>{d.remove();res(i===b.length-1)});document.body.appendChild(d)})}
const uiConfirm=m=>uiDialog(m,true),uiAlert=m=>uiDialog(m);
document.addEventListener("pointerdown",()=>SoundEngine.getContext(),{once:true,capture:true});

SPREADS.gt={id:"gt",name:"大桌牌阵",count:36,desc:"36 张全牌大桌：骑士步、镜像、十字、宫位链",slots:LENORMAND_CARDS.map(c=>`${c.id}宫 · ${c.zh}`)};
document.getElementById("spreadPills").insertAdjacentHTML("beforeend",`<button class="spread-pill" data-spread="gt" onclick="selectSpread('gt')"><span class="sp-name">大桌牌阵</span><span class="sp-sub">36张</span></button>`);
const GT={cols:8,focus:null,modes:new Set(),house:false,x:0,y:0,s:1,cards:null};
const MODES={knight:"骑士步",mirror:"镜像",cross:"十字时间轴",chain:"宫位链",sig:"主角定位"};
const gtRC=i=>GT.cols===8&&i>=32?[4,i-30]:[Math.floor(i/GT.cols),i%GT.cols];
const gtXY=i=>{const[r,c]=gtRC(i);return[10+c*76,10+r*104]};
const gtSize=()=>[GT.cols*76+10,(GT.cols===8?5:4)*104+10];
/* 8×4+4 的底部命运牌不参与几何关系 */
function gtRel(f){const out=new Map(),[r,c]=gtRC(f),C=GT.cols,main=i=>C===9||i<32;
const add=(i,t)=>{if(i!==f)out.set(i,[...(out.get(i)||[]),t])};
if(!main(f))return out;
for(let i=0;i<36;i++){if(!main(i))continue;const[a,b]=gtRC(i),dr=Math.abs(a-r),dc=Math.abs(b-c);
if(GT.modes.has("knight")&&dr*dc===2)add(i,"骑士步");
if(GT.modes.has("mirror")){if(a===r&&b===C-1-c)add(i,"水平镜像");if(b===c&&a===3-r)add(i,"垂直镜像");if(a===3-r&&b===C-1-c)add(i,"对角镜像")}
if(GT.modes.has("cross")){if(a===r)add(i,b<c?"过去":"未来");if(b===c)add(i,a<r?"意识/显性":"潜意识/根基")}}
return out}
function gtChain(f){const seq=[f],t=state.tableCards;while(state.flippedIndices.has(seq.at(-1))){const n=t[seq.at(-1)]-1;if(seq.includes(n))break;seq.push(n)}return seq}
function gtChainText(seq){return seq.map(i=>state.flippedIndices.has(i)?`${CARD_MAP[state.tableCards[i]].zh}落入${i+1}${CARD_MAP[i+1].zh}宫`:`${i+1}宫（未翻开）`).join(" → ")}
function gtRender(){
if(GT.cards!==state.tableCards){GT.cards=state.tableCards;GT.focus=null;setTimeout(gtFit,0)}
let v=document.getElementById("gtView");const grid=document.getElementById("spreadGrid");
if(!v){v=document.createElement("div");v.id="gtView";grid.after(v);v.innerHTML='<div class="gt-bar" id="gtBar"></div><div id="gtPort"><div id="gtStage"></div></div>';gtGestures(v.querySelector("#gtPort"))}
v.hidden=false;grid.style.display="none";
["houseToggleWrap","nineHintBanner"].forEach(id=>document.getElementById(id).style.display="none");
const btn=(t,fn,on)=>`<button class="btn btn-sm ${on?"on":""}" onclick="${fn}">${t}</button>`;
document.getElementById("gtBar").innerHTML=btn("8×4+4","gtCols(8)",GT.cols===8)+btn("9×4","gtCols(9)",GT.cols===9)+Object.entries(MODES).map(([k,n])=>btn(n,`gtMode('${k}')`,GT.modes.has(k))).join("")+btn("36宫位","GT.house=!GT.house;gtRender()",GT.house)+[0,1,2,3].map(r=>btn(`翻第${r+1}行`,`gtRow(${r})`)).join("")+(GT.cols===8?btn("翻命运牌","gtRow(4)"):"")+btn("－","gtZoom(.8)")+btn("＋","gtZoom(1.25)")+btn("适应屏幕","gtFit()")+(GT.focus!==null?btn("焦点牌详情","openCardDetailModal(state.tableCards[GT.focus],SPREADS.gt.slots[GT.focus])"):"");
const f=GT.focus,rel=f===null?new Map():gtRel(f),lines=[];
if(GT.modes.has("sig"))state.tableCards.forEach((id,i)=>{if((id===28||id===29)&&state.flippedIndices.has(i)){const[r,c]=gtRC(i);rel.set(i,["主角"]);state.tableCards.forEach((_,j)=>{const[a,b]=gtRC(j);if(j!==i&&(GT.cols===9||(i<32&&j<32))&&Math.abs(a-r)<2&&Math.abs(b-c)<2){rel.set(j,["近身"]);lines.push([i,j])}})}});
rel.forEach((t,i)=>{if(f!==null&&!t.includes("主角")&&!t.includes("近身"))lines.push([f,i])});
const chain=f!==null&&GT.modes.has("chain")?gtChain(f):[];
const pt=i=>gtXY(i).map((n,k)=>n+(k?46:33));
const[W,H]=gtSize();
document.getElementById("gtStage").style.cssText+=`;width:${W}px;height:${H}px`;
document.getElementById("gtStage").innerHTML=state.tableCards.map((id,i)=>{const c=CARD_MAP[id],[x,y]=gtXY(i),up=state.flippedIndices.has(i),n=chain.indexOf(i),url=assetCache.cards[id];
const cls=`gt-c ${up?"":"back"} ${i===f?"focus":rel.has(i)||n>0?"hit":""} ${state.justFlippedIdx===i?"gt-new":""}`;
return `<div class="${cls}" data-i="${i}" style="left:${x}px;top:${y}px" title="${(rel.get(i)||[]).join("·")}">${up?`<small>${id} ${c.suit}</small>${url?`<img src="${url}" alt="">`:`${gtArt(c)}`}<b>${id} ${c.zh}</b><small>${c.en}</small>`:i+1}${GT.house?`<i>落入:${CARD_MAP[i+1].zh}宫</i>`:""}${n>=0?`<em>${n+1}</em>`:""}</div>`}).join("")
+`<svg width="${W}" height="${H}"><defs><marker id="gtA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e8cc93"/></marker></defs>${lines.map(([a,b])=>`<path d="M${pt(a)}L${pt(b)}" stroke="#e8cc93" stroke-opacity=".5" stroke-width="2"/>`).join("")}${chain.slice(1).map((b,k)=>`<path d="M${pt(chain[k])}L${pt(b)}" stroke="#ffd98a" stroke-width="2.5" opacity=".8" marker-end="url(#gtA)"/>`).join("")}</svg>`;
gtApply();
document.getElementById("flipAllBtn").style.display=state.flippedIndices.size===36?"none":"inline-flex";
const n={pos:0,neu:0,neg:0};state.flippedIndices.forEach(i=>n[CARD_MAP[state.tableCards[i]].polarity]++);
const list=[...rel].filter(([i])=>state.flippedIndices.has(i)).map(([i,t])=>`<li>${t.join("·")}：${CARD_MAP[state.tableCards[i]].zh}（${i+1}宫）</li>`).join("");
document.getElementById("readingAnalysisBox").innerHTML=`<div class="reading-card">已翻 ${state.flippedIndices.size}/36 · 正 ${n.pos} · 中 ${n.neu} · 负 ${n.neg}<br>${f===null?"点击已翻开的牌设为焦点牌":""}${chain.length?`<p>宫位链：${gtChainText(chain)}</p>`:""}<ul>${list}</ul><button class="btn btn-sm" onclick="gtPrompt()">复制解牌提示词</button></div>`}
function gtPrompt(){const t=state.tableCards,f=GT.focus,known=i=>state.flippedIndices.has(i);
const text=`你是专业雷诺曼占卜师。问题：${document.getElementById("questionInput").value.trim()||"自由排盘"}\n牌阵：大桌 ${GT.cols===8?"8×4+4":"9×4"}\n${t.map((id,i)=>known(i)?`${i+1}宫(${CARD_MAP[i+1].zh})：${id} ${CARD_MAP[id].zh}`:"").filter(Boolean).join("\n")}${f!==null?`\n焦点牌：${CARD_MAP[t[f]].zh}\n${[...gtRel(f)].filter(([i])=>known(i)).map(([i,a])=>a.join("·")+"："+CARD_MAP[t[i]].zh).join("\n")}\n宫位链：${gtChainText(gtChain(f))}`:""}\n请结合落宫与关联牌给出解读和建议。`;
navigator.clipboard?.writeText(text).then(()=>showToast("提示词已复制"),()=>uiAlert(text))||uiAlert(text)}
function gtCols(n){GT.cols=n;gtRender();gtFit()}
function gtMode(k){GT.modes.has(k)?GT.modes.delete(k):GT.modes.add(k);gtRender()}
function gtRow(r){state.tableCards.forEach((_,i)=>{if(gtRC(i)[0]===r)state.flippedIndices.add(i)});state.justFlippedIdx=null;SoundEngine.playFlip();gtRender()}
function gtApply(){const s=document.getElementById("gtStage");s.style.transform=`translate3d(${GT.x}px,${GT.y}px,0) scale(${GT.s})`;s.classList.toggle("gt-lod",GT.s<.85)}
const gtClamp=s=>Math.min(2,Math.max(.5,s));
function gtZoom(k,cx,cy){const p=document.getElementById("gtPort");cx??=p.clientWidth/2;cy??=p.clientHeight/2;const s=gtClamp(GT.s*k),q=s/GT.s;GT.x=cx-(cx-GT.x)*q;GT.y=cy-(cy-GT.y)*q;GT.s=s;gtApply()}
function gtFit(){const p=document.getElementById("gtPort");if(!p)return;const[W,H]=gtSize();GT.s=gtClamp(Math.min(p.clientWidth/W,p.clientHeight/H));GT.x=(p.clientWidth-W*GT.s)/2;GT.y=(p.clientHeight-H*GT.s)/2;gtApply()}
function gtGestures(p){const P=new Map();let moved=0,card=null,vx=0,vy=0,last=0,raf;
p.onpointerdown=e=>{cancelAnimationFrame(raf);if(!P.size){moved=0;vx=vy=0;card=e.target.closest(".gt-c")}else moved=99;P.set(e.pointerId,[e.clientX,e.clientY]);p.setPointerCapture(e.pointerId)};
p.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];
if(P.size===2){const q=[...P].find(([k])=>k!==e.pointerId)[1],b=p.getBoundingClientRect(),d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);GT.x+=(n[0]-o[0])/2;GT.y+=(n[1]-o[1])/2;gtZoom(d1/(d0||1),(n[0]+q[0])/2-b.left,(n[1]+q[1])/2-b.top)}
else{vx=n[0]-o[0];vy=n[1]-o[1];moved+=Math.abs(vx)+Math.abs(vy);GT.x+=vx;GT.y+=vy;gtApply()}P.set(e.pointerId,n);last=e.timeStamp};
p.onpointerup=p.onpointercancel=e=>{P.delete(e.pointerId);if(P.size)return;
if(moved<8){if(card&&e.type==="pointerup")gtTap(+card.dataset.i);return}
if(e.timeStamp-last<80){const go=()=>{vx*=.92;vy*=.92;GT.x+=vx;GT.y+=vy;gtApply();if(Math.abs(vx)+Math.abs(vy)>.5)raf=requestAnimationFrame(go)};go()}};
p.onwheel=e=>{e.preventDefault();const b=p.getBoundingClientRect();gtZoom(e.deltaY<0?1.1:.9,e.clientX-b.left,e.clientY-b.top)}}
function gtTap(i){if(state.flippedIndices.has(i)){GT.focus=GT.focus===i?null:i;state.justFlippedIdx=null}else{state.flippedIndices.add(i);state.justFlippedIdx=i;SoundEngine.playFlip()}SoundEngine.vibrate(10);gtRender()}
const baseRender=renderTable;
renderTable=function(){if(state.spreadId==="gt")return gtRender();const v=document.getElementById("gtView");if(v)v.hidden=true;document.getElementById("spreadGrid").style.display="";baseRender()};
