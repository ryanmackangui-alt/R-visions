# Révisions

Mini-applications web de révision, une par cours. Chaque appli est une seule page HTML qui marche sur téléphone, garde la progression dans le navigateur et propose : cours complété et vérifié, fiche express, références, flashcards, QCM, cas pratiques, pièges et examen blanc.

## Les applis

| Cours | Dossier | Lien |
| --- | --- | --- |
| SQL (R5.04) | racine | [ouvrir](https://ryanmackangui-alt.github.io/R-visions/) |
| Propriété intellectuelle (R5.02, A. Mbotaingar) | `pi/` | [ouvrir](https://ryanmackangui-alt.github.io/R-visions/pi/) |

## Autres pages

| Page | Dossier | Lien |
| --- | --- | --- |
| D'Adam à Jésus-Christ : arbre généalogique interactif (1 Chroniques 1 à 9 et 23 à 26, Matthieu 1:1-17) | `genealogie-christ/` | [ouvrir](https://ryanmackangui-alt.github.io/R-visions/genealogie-christ/) |

## Créer l'appli d'un nouveau cours

Dans une session Claude Code ouverte sur ce dépôt, il suffit d'écrire par exemple :

> Crée l'appli de révision pour mon cours de [matière] de [prof]. Mes notes sont dans Notion (page « … »). Je joins le plan et le support. Examen le [date], j'ai [durée] pour réviser, format : [QCM / cas pratiques / exercices].

Claude suit alors la procédure `.claude/skills/appli-revision/SKILL.md`. Hors de ce dépôt, utilise le prompt complet de `PROMPT_appli_revision.md`. Pour quelqu'un qui n'a ni GitHub ni Claude Code, envoie-lui le PDF `Cree_ton_appli_de_revision.pdf` (version étudiant + version collège) : il suffit de coller le prompt dans n'importe quelle IA, avec son cours en pièces jointes.

## Organisation

- `modele/` : moteur commun à toutes les applis (ne pas modifier pour un cours) et `contenu-exemple.js`, le squelette à remplir.
- `<dossier>/contenu.js` : tout ce qui est propre à un cours. C'est le seul fichier à écrire.
- `outils/build.js <dossier>` : vérifie le contenu et génère `<dossier>/index.html`.
- `outils/test.js <dossier>` : teste l'appli dans un navigateur (toutes les vues, QCM, flashcards, examen, affichage mobile).
