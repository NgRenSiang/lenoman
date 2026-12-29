(()=>{
function libImg(el){const n=el.dataset.n|0,ext=["png","jpg"][n];if(ext){el.dataset.n=n+1;el.src=el.getAttribute("src").replace(/\.\w+$/,"."+ext)}else el.closest(".lib").remove()}
window.libImg=libImg;
const img=(name,alt)=>`<img src="${(window.CARD_LIB||{})[name]||"assets/cards/"+name+".webp"}" alt="${alt}" onerror="libImg(this)">`;
const nn=id=>String(id).padStart(2,"0");
/* 优先级：IndexedDB 上传 > assets/cards > SVG（垫在图片下层） */
const front=buildCardFrontHTML;
buildCardFrontHTML=function(c){const html=front(c);if(assetCache.cards[c.id])return html;
const over=`<div class="lib">${img(nn(c.id),escapeHtml(c.zh))}<div class="cf-custom-top"><span class="cf-custom-pill">${nn(c.id)}</span><span class="cf-custom-pill ${isRedSuit(c.suit)?"suit-red":""}">${c.suit}</span></div><div class="cf-custom-bottom"><div class="cf-zh"><span class="polarity-dot ${polarityLabel(c.polarity).dot}"></span>${c.zh}</div><div class="cf-en">${c.en}</div></div></div>`;
return html.trim().replace(/<\/div>$/,over+"</div>")};
const back=buildCardBackHTML;
buildCardBackHTML=function(){const html=back();if(assetCache.back)return html;
return html.trim().replace(/<\/div>$/,`<div class="lib">${img("back","卡背")}<span class="card-back-tap">点击翻牌</span></div></div>`)};
window.gtArt=c=>`<span class="gt-art">${cardArt(c)}<span class="lib">${img(nn(c.id),"")}</span></span>`;

const apply=()=>{const g=state.prefs.theme!=="dark";document.body.classList.toggle("ghibli",g);document.querySelector('meta[name="theme-color"]').content=g?"#f6efdd":"#0b0e17";
document.querySelectorAll("[data-theme-btn]").forEach(b=>b.classList.toggle("btn-gold",b.dataset.themeBtn===(g?"ghibli":"dark")));
document.querySelectorAll("[data-theme-btn]").forEach(b=>b.textContent=(b.dataset.themeBtn===(g?"ghibli":"dark")?"✓ ":"")+(b.dataset.themeBtn==="dark"?"暗黑鎏金星空":"晴空暖纸"))};
window.setTheme=t=>{updatePref("theme",t);apply()};
document.getElementById("tab-settings").insertAdjacentHTML("afterbegin",`<div class="reading-card"><div>界面主题</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn-sm" data-theme-btn="dark" onclick="setTheme('dark')"></button><button class="btn btn-sm" data-theme-btn="ghibli" onclick="setTheme('ghibli')"></button></div></div>`);
apply();
})();
