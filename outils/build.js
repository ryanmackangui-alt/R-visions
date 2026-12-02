#!/usr/bin/env node
/* Assemble une appli de révision : node outils/build.js <dossier>
   Lit <dossier>/contenu.js, vérifie sa cohérence, écrit <dossier>/index.html
   à partir du modèle commun (modele/head.html + helpers.js + moteur.js). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const dir = process.argv[2];
if (!dir) { console.error('Usage : node outils/build.js <dossier>'); process.exit(1); }
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const head = read('modele/head.html'), helpers = read('modele/helpers.js'), moteur = read('modele/moteur.js');
const contenu = fs.readFileSync(path.resolve(root, dir, 'contenu.js'), 'utf8');

// Évalue le contenu hors navigateur pour le vérifier
const expose = '\n;globalThis.__x = { CONFIG, CHAPTERS, CH_LABEL, DEFS, QB,' +
  ' REFS: typeof REFS !== "undefined" ? REFS : [], REFS2: typeof REFS2 !== "undefined" ? REFS2 : [],' +
  ' OPEN: typeof OPEN !== "undefined" ? OPEN : [], CASES: typeof CASES !== "undefined" ? CASES : [],' +
  ' TRAPS: typeof TRAPS !== "undefined" ? TRAPS : [], EXPRESS: typeof EXPRESS !== "undefined" ? EXPRESS : "" };';
const ctx = vm.createContext({});
try { vm.runInContext(helpers + '\n' + contenu + expose, ctx, { filename: dir + '/contenu.js' }); }
catch (e) { console.error('Erreur dans contenu.js :', e.message); process.exit(1); }
const X = ctx.__x, errs = [], warns = [];
const need = ['prefix', 'title', 'brand', 'module', 'heading', 'intro', 'casTab'];
need.forEach(k => { if (!X.CONFIG[k]) errs.push('CONFIG.' + k + ' manquant'); });
if (!/^[a-z0-9-]+$/.test(X.CONFIG.prefix || '')) errs.push('CONFIG.prefix : minuscules, chiffres, tirets');
X.CHAPTERS.forEach(c => { if (!X.CH_LABEL[c.id]) errs.push('Chapitre « ' + c.id + ' » absent de CH_LABEL'); if (!c.html || c.html.length < 300) warns.push('Chapitre « ' + c.id + ' » très court'); });
Object.keys(X.CH_LABEL).forEach(k => { if (!X.CHAPTERS.some(c => c.id === k)) errs.push('CH_LABEL « ' + k + ' » sans chapitre'); });
X.QB.forEach(q => {
  if (!X.CH_LABEL[q.ch]) errs.push('QCM « ' + q.text.slice(0, 50) + ' » : chapitre inconnu ' + q.ch);
  if (!Array.isArray(q.opts) || q.opts.length < 3) errs.push('QCM « ' + q.text.slice(0, 50) + ' » : au moins 3 options');
  else if (new Set(q.opts).size !== q.opts.length) errs.push('QCM « ' + q.text.slice(0, 50) + ' » : options en double');
  if (!q.exp) errs.push('QCM « ' + q.text.slice(0, 50) + ' » : explication manquante');
});
Object.keys(X.CH_LABEL).forEach(k => { const n = X.QB.filter(q => q.ch === k).length; if (n < 8) warns.push(n + ' QCM seulement pour « ' + X.CH_LABEL[k] + ' » (viser 10+)'); });
X.DEFS.concat(X.REFS, X.REFS2).forEach(d => { if (d.length !== 3 || !X.CH_LABEL[d[2]]) errs.push('Carte/référence mal formée : ' + JSON.stringify(d).slice(0, 80)); });
X.CASES.forEach(c => { if (!c.t || !c.facts || !Array.isArray(c.qs)) errs.push('Cas mal formé : ' + (c.t || '?')); });
if (errs.length) { console.error('Contenu invalide :\n- ' + errs.join('\n- ')); process.exit(1); }

const h = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const refs = X.REFS.length + X.REFS2.length >= 7;
const page = head
  .replace('{{TITLE}}', h(X.CONFIG.title))
  .replace('{{DESCRIPTION}}', h(X.CONFIG.description || X.CONFIG.title))
  .replace('{{BRAND}}', h(X.CONFIG.brand))
  .replace('{{INITIAL}}', h(X.CONFIG.initial || X.CONFIG.brand[0]))
  .replace('{{REFS_TAB}}', refs ? '      <a href="#articles" data-v="articles">' + h(X.CONFIG.refsTab || 'Références') + '</a>\n' : '')
  .replace('{{CAS_TAB}}', h(X.CONFIG.casTab))
  + helpers + '\n' + contenu + '\n' + moteur;
fs.writeFileSync(path.resolve(root, dir, 'index.html'), page);
console.log(`${dir}/index.html écrit (${Math.round(page.length / 1024)} Ko)`);
console.log(`  ${X.CHAPTERS.length} chapitres · ${X.QB.length} QCM de fond · ${X.DEFS.length} flashcards · ${X.REFS.length + X.REFS2.length} références · ${X.CASES.length} cas · ${X.OPEN.length} questions de cours · ${X.TRAPS.length} pièges`);
if (warns.length) console.log('Avertissements :\n- ' + warns.join('\n- '));
