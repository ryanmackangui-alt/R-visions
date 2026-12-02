---
name: appli-revision
description: Crée une nouvelle mini-application web de révision pour un cours (cours complété et vérifié, fiche express, références, flashcards, QCM difficiles, cas pratiques, pièges, examen blanc) à partir des notes de l'étudiant (Notion, PDF, PPTX, photos) et la publie dans ce dépôt. À utiliser dès que l'utilisateur demande une appli, un outil ou un support de révision pour un cours, un partiel, un devoir ou un examen.
---

# Créer une appli de révision

Toutes les applis de ce dépôt partagent le même moteur. Pour un nouveau cours, **on n'écrit que `<dossier>/contenu.js`** ; le reste est fourni :

- `modele/head.html`, `modele/helpers.js`, `modele/moteur.js` : moteur commun. Ne pas les modifier pour un cours. Une amélioration du moteur profite à toutes les applis : il faut alors reconstruire chacune (`node outils/build.js <dossier>` pour chaque dossier qui a un `contenu.js`) et les retester.
- `modele/contenu-exemple.js` : squelette commenté du format de contenu. Le copier, ne pas l'inventer.
- `pi/contenu.js` : exemple complet de référence (droit, niveau d'exigence attendu).
- `outils/build.js <dossier>` : vérifie le contenu et écrit `<dossier>/index.html`.
- `outils/test.js <dossier>` : test dans Chromium (toutes les vues, QCM, flashcards, examen, mobile).

La racine (`index.html`) est une appli existante : ne jamais l'écraser. Chaque cours a son propre dossier.

## 1. Cadrer (sans bloquer)

Relever dans la demande : matière et code du module, enseignant, niveau, date de l'examen, temps de révision disponible, format de l'épreuve, où sont les notes. Si un élément manque, choisir une hypothèse raisonnable, l'annoncer en une ligne et continuer. Ne poser une question que si le travail est réellement impossible sans la réponse (par exemple : on ne sait pas quel cours).

Choisir un dossier court en minuscules (`pi`, `compta`, `marketing-s5`) qui n'existe pas déjà, et un `CONFIG.prefix` identique.

## 2. Collecter tout le matériau

- Lire en entier chaque fichier joint. PPTX : décompresser et extraire le texte de chaque diapositive dans l'ordre. PDF : lire toutes les pages.
- Notes Notion : chercher par nom du prof, intitulé du cours, mots-clés du plan ; ouvrir toutes les pages pertinentes, y compris « Untitled », « suite », brouillons. Ne pas s'arrêter au premier résultat.
- Vérifier l'orthographe exacte du nom de l'enseignant dans les documents officiels (diaporama, en-tête du support) : les notes la déforment souvent.
- Construire le plan détaillé en suivant exactement l'ordre et les intitulés du prof, y ranger les notes, lister les trous (parties sans notes, phrases coupées, « voir support »).

## 3. Vérifier et compléter

Pour chaque définition, chiffre, date, seuil, taux, article, arrêt, formule, auteur :

- Vérifier sur des sources primaires et récentes (textes officiels, sites institutionnels, normes, documentation officielle, manuels de référence), en lançant les recherches en parallèle. Si une source est inaccessible, recouper sur au moins deux autres sources sérieuses.
- Écart entre les notes et la source : ne pas corriger en silence. Encadré `fix(...)` : ce qui est noté, ce que dit la source, quoi écrire à l'examen. Si le prof a pu simplifier à l'oral, donner les deux versions et conseiller de lui demander.
- Point invérifiable : le dire dans le contenu (« à vérifier ») et ne jamais inventer un numéro, une date, une décision ou un chiffre.
- Compléments hors notes : dans `plus(...)`, pour que l'étudiant voie ce qui vient du cours et ce qui n'en vient pas.

## 4. Rédiger `contenu.js`

Partir de `modele/contenu-exemple.js`. Niveau attendu (voir `pi/contenu.js`) :

- **Chapitres** : un par grande partie du plan, intitulés du prof. Chacun contient les définitions exactes en gras, au moins un `key`, les `trap` réels, des tableaux comparatifs quand deux notions se confondent, et les références avec `A('…')`.
- **QCM** : au moins 10 à 15 par chapitre. Difficiles et discriminants : mises en situation, distracteurs tirés des vraies confusions (régimes voisins, exception prise pour le principe, chiffres ou numéros proches). La bonne réponse en premier (mélangée à l'affichage). L'explication dit pourquoi c'est juste et pourquoi le piège est faux.
- **REFS** : toutes les références exactes si la matière en comporte (articles, normes, formules, dates, auteurs). Elles génèrent automatiquement QCM et flashcards dans les deux sens. Laisser vide sinon.
- **DEFS** (flashcards) : 30 ou plus, formulées comme les attend l'examen.
- **CASES** : 4 à 6 cas pratiques ou exercices réalistes, avec une grille de points vérifiables (pour un calcul : chaque étape et le résultat chiffré).
- **OPEN** : 5 ou 6 questions de cours avec les points attendus.
- **TRAPS** : 10 ou plus, dont tous les écarts notes / sources.
- **EXPRESS** : fiche express en 4 cartes (définitions, chiffres, listes, régimes ou formules).
- Adapter `casTab` et `casMethod` à la matière (cas pratique juridique, exercice de calcul, étude de cas…).
- Français correct, accents, guillemets « ».

## 5. Construire, tester, publier

```bash
node outils/build.js <dossier>
```

Corriger toute erreur signalée ; traiter les avertissements (chapitres trop courts, trop peu de QCM).

```bash
node outils/test.js <dossier>
```

Le test doit afficher « OK : aucune erreur ». Puis ajouter l'appli à la liste du `README.md`, committer `<dossier>/contenu.js`, `<dossier>/index.html` et le README, et pousser. Ne jamais modifier les dossiers des autres applis.

L'URL publiée est `https://<compte>.github.io/<dépôt>/<dossier>/` si GitHub Pages est actif sur la branche principale. Si elle ne peut pas être ouverte depuis la session, le dire au lieu de l'affirmer.

## 6. Compte rendu (court, en français)

1. Le lien et le contenu réel (chiffres affichés par `build.js`).
2. Par quoi commencer : le diagnostic à froid, puis le programme de l'accueil.
3. Les écarts importants entre les notes et les sources.
4. Ce qui n'a pas pu être vérifié ou testé.
5. Les sources principales, en liens.
6. Le niveau de confiance (élevé, moyen ou faible) et pourquoi.
