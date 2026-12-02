# Créer ton appli de révision avec une IA

Ce prompt transforme tes notes de cours en une petite application de révision : le cours remis au propre et vérifié, une fiche à apprendre, des flashcards, des QCM, des exercices et un examen blanc noté sur 20. Tu obtiens un fichier que tu ouvres d'un double-clic sur ton ordinateur. Pas besoin de compte ni de site.

## Comment faire

1. **Ouvre une IA** : ChatGPT, Claude, Gemini… Prends la version la plus puissante que tu as. Les versions gratuites marchent aussi, mais font des applis plus petites.
2. **Active la recherche web** si l'IA la propose : elle vérifiera mieux tes notes.
3. **Copie le texte du cadre ci-dessous** et colle-le dans l'IA.
4. **Remplace tout ce qui est entre crochets** `[ … ]` par tes infos : matière, nom du prof, date de l'examen, temps pour réviser.
5. **Ajoute tes notes** à la place de `[colle tes notes ici]`, ou joins-les en fichier (PDF, photo, Word). Joins aussi le plan ou le support du prof si tu l'as.
6. **Envoie**, puis attends : ça peut prendre quelques minutes.
7. **Récupère le fichier** :
   - si l'IA propose un bouton de téléchargement, télécharge le fichier ;
   - si elle donne du code, copie-le en entier dans un fichier texte et enregistre-le sous `revision.html`. Le Bloc-notes sur Windows ou TextEdit en « texte brut » sur Mac font l'affaire.
8. **Double-clique sur le fichier** : il s'ouvre dans ton navigateur. Ta progression est gardée dans ce navigateur.

## Si ça ne marche pas

- **La page est blanche ou des onglets ne répondent pas** : réponds à l'IA « Le fichier ne marche pas : [ce que tu vois]. Corrige-le et redonne-moi le fichier complet. »
- **L'IA s'arrête au milieu du code** : écris « Continue exactement où tu t'es arrêté. » Si ça recommence, écris « Refais un fichier plus court mais complet. »
- **Sur téléphone**, ouvrir le fichier est souvent compliqué : utilise l'ordinateur, ou l'aperçu de l'IA quand il existe.

## Attention

L'IA peut se tromper. Elle signale ce qu'elle n'a pas pu vérifier et les points où tes notes ne collent pas avec les sources : lis ces passages, et en cas de doute, demande à ton prof. C'est lui qui note.

## Le prompt à copier

```text
Tu es un enseignant expert de la matière ci-dessous, un spécialiste des sciences de l'apprentissage et un développeur front-end rigoureux. Crée-moi une application de révision sous la forme d'**un seul fichier HTML autonome** que j'ouvrirai d'un double-clic, hors ligne, sans hébergement.

**Infos**
- Matière, niveau : [ex. Droit de la propriété intellectuelle, BUT 3]
- Enseignant : [nom exact tel qu'il figure sur le support]
- Examen : [date], format [QCM / questions de cours / cas pratiques / exercices de calcul]
- Temps de révision disponible : [ex. 3 h ce soir]
- Exigence : [ex. très précis sur les définitions et les références]

**Matériau**
Mes notes (prises vite, parfois fausses), le plan et le support du prof sont ci-dessous ou en pièces jointes. Le plan du prof fait foi pour la structure, les sources officielles pour le fond.
[colle tes notes ici]

**Étape 1 — Fond (avant d'écrire le code)**
1. Reconstitue le plan détaillé du cours dans l'ordre et avec les intitulés du prof, en y rangeant mes notes ; repère les trous.
2. Vérifie chaque définition, chiffre, date, référence, formule. Si tu peux chercher sur le web, utilise des sources primaires et récentes. Si tu ne peux pas vérifier un point, écris « à vérifier » : n'invente jamais un chiffre, une date, un article ou un auteur.
3. Quand mes notes contredisent la source, ne corrige pas en silence : prépare un encadré « Tes notes ≠ la source » (ce que j'ai noté / ce que dit la source / quoi écrire à l'examen).
4. Montre-moi en 10 lignes maximum le plan retenu et les écarts trouvés, puis enchaîne directement sur le code, sans attendre ma réponse.

**Étape 2 — L'application**
Onglets : Accueil (programme minuté selon mon temps + progression), Cours (un chapitre par partie du plan, encadrés « À retenir », « Piège », « Tes notes ≠ la source »), Fiche express, Flashcards, QCM, Cas pratiques ou exercices, Pièges, Examen blanc.
Pédagogie :
- diagnostic à froid de 2 questions par chapitre en premier ;
- QCM corrigés immédiatement avec explication du piège ;
- les questions et cartes ratées reviennent jusqu'à être réussies (« Mes erreurs ») ;
- mode « Tout mélangé » ;
- cas pratiques rédigés sur papier puis grille de points à cocher ;
- examen blanc chronométré noté sur 20 avec corrigé.
Difficulté : questions de mise en situation, pièges tirés des vraies confusions (notions voisines, exception prise pour le principe, chiffres proches). Vise environ 10 QCM par chapitre, 40 flashcards, 4 cas, 10 pièges.
Technique :
- HTML, CSS et JavaScript dans le même fichier, sans bibliothèque externe ;
- progression enregistrée dans le navigateur (localStorage, entouré de try/catch) ;
- thème clair et sombre, lisible sur téléphone ;
- français correct.
Écris d'abord tout le contenu du cours comme données (tableaux d'objets), puis le code qui les affiche : c'est plus court et plus fiable.
Dans les données, place toujours la bonne réponse en premier ; le code mélange l'ordre des réponses à chaque affichage (mélange de Fisher-Yates), sinon la bonne réponse se devine à sa position.
Si tu dois réduire le volume, garde en priorité les QCM et les écarts notes / sources.

**Livraison**
- Si tu peux créer un fichier téléchargeable ou un aperçu (canvas, artifact), fais-le et nomme le fichier `revision-[matiere].html`.
- Sinon, donne le code complet dans **un seul bloc**, du `<!DOCTYPE html>` au `</html>`.
- Si tu risques d'être coupé par la longueur, réduis le nombre de questions plutôt que de livrer un fichier incomplet, et dis-le.
- Relis le code avant de le livrer : balises fermées, aucune erreur JavaScript, tous les onglets fonctionnent.
- Termine par : comment ouvrir le fichier, les écarts notes / sources, ce que tu n'as pas pu vérifier, ton niveau de confiance (élevé, moyen ou faible).

```
