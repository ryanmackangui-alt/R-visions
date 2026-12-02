/* =========================================================
   SQUELETTE DE CONTENU — copier dans <dossier>/contenu.js et remplir.
   Seul ce fichier change d'un cours à l'autre ; le moteur est commun.
   Aides disponibles dans le HTML des chapitres :
     key(h) « À retenir » · trap(h) « Piège d'examen » · tip(h) « Astuce mémo »
     fix(h) « Tes notes ≠ la source » · plus(h) « Pour aller plus loin » · A('L. 121-1') référence
   Construire : node outils/build.js <dossier>   Tester : node outils/test.js <dossier>
   ========================================================= */
const CONFIG = {
  prefix: 'exemple',                 // unique par appli (clé de stockage de la progression)
  title: 'Révision Exemple',         // titre de l'onglet du navigateur
  description: 'Application de révision du cours Exemple.',
  brand: 'Exemple',                  // nom court dans l'en-tête
  initial: 'E',                      // 1 caractère dans l'icône
  module: 'R0.00 · Intitulé · Nom du prof',
  heading: 'Réviser l’exemple',
  intro: 'Ce que couvre l’appli, en une ou deux phrases. Tes notes ont été complétées et vérifiées : chaque écart est signalé.',
  refsTab: 'Références',             // onglet affiché seulement s'il y a au moins 7 références
  refsQuizLabel: 'Références',
  refsIntro: '',
  refs2Title: '',
  refsTip: '',
  casTab: 'Exercices',               // « Cas pratiques », « Exercices », « Questions de cours »…
  casMethod: 'Méthode : données → formule → calcul posé → résultat avec unité → interprétation.'
};

/* Chapitres : suivre l'ordre et les intitulés exacts du plan du prof. */
const CHAPTERS = [
{ id: 'ch1', n: '1', title: 'Premier chapitre', time: '15 min', html: `
<p class="muted">Partie du plan couverte.</p>
<h3>Une notion</h3>
<p>Définition rédigée clairement, avec les mots exacts du cours en <b>gras</b>.</p>
${key(`<p>Ce qu’il faut absolument retenir.</p>`)}
${fix(`<p>Tes notes disent X ; la source dit Y. À l’examen, écris Y.</p>`)}
${trap(`<p>La confusion classique et comment l’éviter.</p>`)}
` },
{ id: 'ch2', n: '2', title: 'Deuxième chapitre', time: '15 min', html: `
<h3>Une autre notion</h3>
<p>Explication, exemple chiffré ou concret, contre-exemple.</p>
${tip(`<p>Moyen mnémotechnique, seulement s’il aide vraiment.</p>`)}
${plus(`<p>Complément vérifié qui n’était pas dans les notes.</p>`)}
` }
];
/* Une entrée par chapitre, mêmes identifiants que CHAPTERS. */
const CH_LABEL = { ch1: 'Premier chapitre', ch2: 'Deuxième chapitre' };

/* Optionnel : références exactes (articles, normes, formules, dates, auteurs).
   [référence, contenu, id de chapitre]. Génère automatiquement QCM et flashcards. */
const REFS = [];
const REFS2 = [];   // second groupe facultatif (jurisprudence, textes internationaux…)

/* Flashcards : [recto, verso, id de chapitre] */
const DEFS = [
['Définition de la notion', 'Réponse attendue, formulée comme à l’examen.', 'ch1'],
['Formule de …', 'Formule + signification de chaque terme.', 'ch2']
];

/* QCM : q(chapitre, question, [BONNE réponse, piège, piège, piège], explication).
   La bonne réponse est toujours en premier : l'ordre est mélangé à l'affichage. */
q('ch1', 'Question de mise en situation ?', ['Bonne réponse', 'Piège plausible 1', 'Piège plausible 2', 'Piège plausible 3'], 'Pourquoi c’est juste, et pourquoi le piège principal est faux.');
q('ch2', 'Autre question ?', ['Bonne réponse', 'Piège 1', 'Piège 2', 'Piège 3'], 'Explication.');

/* Questions de cours : { t: question, pts: [points attendus dans la réponse] } */
const OPEN = [
{ t: 'Présentez …', pts: ['Définition', 'Premier élément attendu', 'Second élément attendu'] }
];

/* Cas pratiques / exercices : { t, facts, qs: [{ q, pts: [grille de correction] }] } */
const CASES = [
{ t: 'Exercice 1 — titre', facts: 'Énoncé complet avec toutes les données.', qs: [
  { q: 'Question posée ?', pts: ['Étape 1 attendue', 'Étape 2 attendue', 'Résultat attendu (avec le calcul)'] }] }
];

/* Pièges : [titre, explication HTML] */
const TRAPS = [
['Confusion A / B', 'A signifie …, B signifie … ; on les distingue par …']
];

/* Fiche express : HTML libre, idéalement 4 cartes (définitions, chiffres, listes, régimes/formules). */
const EXPRESS = `
<div class="grid g2">
<div class="card"><h3 style="margin-top:0">1. Les définitions</h3><ul><li>…</li></ul></div>
<div class="card"><h3 style="margin-top:0">2. Les chiffres et formules</h3><ul><li>…</li></ul></div>
</div>`;
