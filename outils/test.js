#!/usr/bin/env node
/* Teste une appli de révision dans Chromium : node outils/test.js <dossier>
   Parcourt toutes les vues (mobile), fait un QCM complet, des flashcards,
   un examen blanc, et échoue s'il y a une erreur JS ou un débordement. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const dir = process.argv[2];
if (!dir) { console.error('Usage : node outils/test.js <dossier>'); process.exit(1); }
const url = 'file://' + path.resolve(__dirname, '..', dir, 'index.html');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => m.type() === 'error' && !/fonts\.g/.test(m.text()) && errs.push(m.text()));
  await p.goto(url + '#home');
  const chapters = await p.evaluate(() => CHAPTERS.map(c => c.id));
  const views = ['home', 'cours', ...chapters.map(c => 'cours/' + c), 'fiche', 'articles', 'cartes', 'quiz', 'cas', 'pieges', 'examen'];
  for (const v of views) {
    await p.goto(url + '#' + v); await p.waitForTimeout(80);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 1) errs.push('Débordement horizontal sur #' + v + ' (' + over + ' px)');
  }
  await p.goto(url + '#quiz/diag');
  const n = await p.evaluate(() => document.querySelector('.muted.small').textContent.match(/\/ (\d+)/)[1]);
  for (let i = 0; i < +n; i++) { await p.click('#opts .opt'); await p.click('#next'); }
  await p.goto(url + '#cartes/all'); await p.click('#flip'); await p.click('#no'); await p.click('#flip'); await p.click('#yes');
  await p.goto(url + '#examen'); await p.click('#go');
  const total = await p.evaluate(() => +document.querySelector('.pill.acc').textContent.match(/\/ (\d+)/)[1]);
  for (let i = 0; i < total - 1; i++) { await p.click('#opts .opt'); await p.click('#nx'); }
  await p.click('#opts .opt'); await p.click('#fin');
  const note = await p.evaluate(() => document.querySelector('h2').textContent);
  await b.close();
  console.log(`${views.length} vues · diagnostic ${n} q. · examen ${total} q. (${note})`);
  if (errs.length) { console.error('ÉCHEC :\n- ' + errs.join('\n- ')); process.exit(1); }
  console.log('OK : aucune erreur.');
})().catch(e => { console.error('ÉCHEC :', e.message); process.exit(1); });
