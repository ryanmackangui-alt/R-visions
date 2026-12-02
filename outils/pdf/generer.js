#!/usr/bin/env node
/* Génère le PDF à partager : node outils/pdf-college/generer.js
   Prend les prompts dans PROMPT_etudiant.md et PROMPT_college.md et écrit Cree_ton_appli_de_revision.pdf à la racine. */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lire = f => fs.readFileSync(path.join(root, f), 'utf8').trim();
const surligne = s => esc(s).replace(/\[[^\]\n]{2,90}\]/g, m => `<span class="fill">${m}</span>`);
const base = 'github.com/ryanmackangui-alt/R-visions/blob/main/';
const html = fs.readFileSync(path.join(__dirname, 'modele.html'), 'utf8')
  .replace('{{PROMPT_ETU}}', surligne(lire('PROMPT_etudiant.md')))
  .replace('{{PROMPT_COL}}', surligne(lire('PROMPT_college.md')))
  .replace('{{LIEN_ETU}}', base + 'PROMPT_etudiant.md')
  .replace('{{LIEN_COL}}', base + 'PROMPT_college.md');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  const out = path.join(root, 'Cree_ton_appli_de_revision.pdf');
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('PDF écrit :', out);
})();
