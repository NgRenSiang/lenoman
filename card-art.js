/* 第 2–4 步的插画：写入 card.svg 并设 card.wc=true */
function cardArt(c){return `<svg viewBox="${c.wc?"0 0 120 140":"0 0 64 64"}" preserveAspectRatio="${c.wc?"xMidYMid slice":"xMidYMid meet"}" style="color:#3d2e22" aria-hidden="true">${c.svg}</svg>`}
const oldFront=buildCardFrontHTML;
buildCardFrontHTML=function(card){if(assetCache.cards[card.id])return oldFront(card);
return `<div class="card-face card-front"><div class="wc-top"><span>${String(card.id).padStart(2,"0")}</span><span class="${isRedSuit(card.suit)?"red":""}">${card.suit}</span></div><div class="wc-art">${cardArt(card)}</div><div class="wc-name"><b><span class="polarity-dot ${polarityLabel(card.polarity).dot}"></span>${card.zh}</b><small>${card.en}</small></div><span class="wc-line"></span></div>`};
const oldBack=buildCardBackHTML;
buildCardBackHTML=function(){if(assetCache.back)return oldBack();
const star=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z" fill="#ffe59a"/>`;
return `<div class="card-face card-back"><svg class="wc-back" viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="150" fill="url(#wc-night)"/><g filter="url(#wc-pencil)">
<circle cx="50" cy="52" r="27" fill="#ffe9a8" opacity=".16"/><path d="M59 30A24 24 0 1 0 68 69A20 20 0 0 1 59 30Z" fill="#ffefb5" stroke="#3d2e22"/>
${star(20,24,1)}${star(80,20,.7)}${star(82,62,.9)}${star(18,70,.5)}${star(38,14,.4)}${star(68,92,.5)}
<path d="M0 116Q22 92 44 112Q66 88 100 108V150H0Z" fill="url(#wc-forest)"/>
<path d="M14 118l9-28l9 28ZM72 116l10-32l10 32Z" fill="#17412f"/>
<path d="M5 150C16 120-2 96 9 70S4 30 14 8M95 150C84 122 102 100 91 76S96 34 86 8" fill="none" stroke="#6f9e5c" stroke-width="2"/>
<path d="M9 70q10-9 14 0q-8 7-14 0M9 44q-9-8-8 2q3 6 8-2M91 76q-10-9-14 0q8 7 14 0M92 42q9-8 8 2q-3 6-8-2M8 104q10-8 13 1q-8 6-13-1M92 108q-10-8-13 1q8 6 13-1" fill="#8fbd6a"/>
<g fill="#ffd66b"><circle cx="34" cy="108" r="1.6"/><circle cx="57" cy="100" r="1.2"/><circle cx="64" cy="122" r="1.8"/></g></g></svg><span class="card-back-tap">点击翻牌</span></div>`};
