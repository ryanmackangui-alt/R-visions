#!/usr/bin/env node
/* Génère le PDF à partager : node outils/pdf-college/generer.js
   Prend le prompt dans PROMPT_college.md et écrit Cree_ton_appli_de_revision.pdf à la racine. */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const prompt = esc(fs.readFileSync(path.join(root, 'PROMPT_college.md'), 'utf8').trim())
  .replace(/\[ex\.[^\]]*\]/g, m => `<span class="fill">${m}</span>`);
const html = fs.readFileSync(path.join(__dirname, 'modele.html'), 'utf8')
  .replace('{{PROMPT}}', prompt)
  .replace('{{LIEN}}', 'github.com/ryanmackangui-alt/R-visions/blob/main/PROMPT_college.md');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  const out = path.join(root, 'Cree_ton_appli_de_revision.pdf');
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('PDF écrit :', out);
})();
