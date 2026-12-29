(()=>{const f=buildCardFrontHTML;
buildCardFrontHTML=function(c){const n=String(c.id).padStart(2,"0");return f(c)};
const r=renderSettings,t=document.getElementById("settingsBackThumb"),w=t.innerHTML;
renderSettings=function(){r();if(!assetCache.back)t.innerHTML=w};renderSettings()})();
