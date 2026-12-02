/* =========================================================
   AIDES DE RÉDACTION (communes à toutes les applis)
   ========================================================= */
const key = h => `<div class="box key"><span class="bt">À retenir</span>${h}</div>`;
const trap = h => `<div class="box trap"><span class="bt">Piège d’examen</span>${h}</div>`;
const tip = h => `<div class="box tip"><span class="bt">Astuce mémo</span>${h}</div>`;
const fix = h => `<div class="box fix"><span class="bt">Tes notes ≠ la source — à vérifier</span>${h}</div>`;
const plus = h => `<div class="box plus"><span class="bt">Pour aller plus loin (complément hors notes)</span>${h}</div>`;
const A = s => `<span class="art">${s}</span>`;
const QB = [];
function q(ch, text, opts, exp) { QB.push({ id: ch + '-' + QB.filter(x => x.ch === ch).length, ch, text, opts, exp }); }
