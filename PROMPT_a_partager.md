# Créer ton appli de révision avec une IA

Tout est aussi dans le PDF à partager : [Cree_ton_appli_de_revision.pdf](Cree_ton_appli_de_revision.pdf).

Ce prompt transforme tes notes de cours en une petite application de révision : le cours remis au propre et vérifié, une fiche à apprendre, des flashcards, des QCM, des exercices et un examen blanc noté sur 20. Tu obtiens un fichier que tu ouvres d'un double-clic sur ton ordinateur. Pas besoin de compte ni de site.

## Comment faire

1. **Ouvre une IA** : ChatGPT, Claude, Gemini… Prends la version la plus puissante que tu as. Les versions gratuites marchent aussi, mais font des applis plus petites.
2. **Active la recherche web** si l'IA la propose : elle vérifiera mieux tes notes.
3. **Copie le texte du cadre ci-dessous** et colle-le dans l'IA.
4. **Remplace tout ce qui est entre crochets** `[ … ]` par tes infos : matière, nom du prof, date de l'examen, temps pour réviser.
5. **Joins ton cours** : tes notes (PDF, photos, Word…), le plan et le support du prof, tout ce que tu as. Tu peux aussi coller tes notes sous le prompt.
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

## Le prompt à copier — version étudiant

À envoyer **avec ton cours en pièces jointes**.

```text
Tu es un enseignant expert de la matière ci-dessous, un spécialiste des sciences de l'apprentissage et un développeur front-end rigoureux. Je t'envoie en pièces jointes tout ce que j'ai sur ce cours. Crée-moi une application de révision sous la forme d'un seul fichier HTML autonome que j'ouvrirai d'un double-clic, hors ligne, sans hébergement.

Infos
- Matière, niveau : [ex. Droit de la propriété intellectuelle, BUT 3]
- Enseignant : [nom exact tel qu'il figure sur le support]
- Examen : [date], format [QCM / questions de cours / cas pratiques / exercices de calcul]
- Temps de révision disponible : [ex. 3 h ce soir]
- Exigence : [ex. très précis sur les définitions et les références]
(Si une ligne n'est pas remplie, déduis-la de mes documents ; si c'est impossible, fais l'hypothèse la plus raisonnable et dis-la.)

Matériau
En pièces jointes : tout ce que j'ai sur ce cours (mes notes, prises vite et parfois fausses, le plan et le support du prof, les polycopiés, les annales…). Lis tout ; si un document est illisible, dis-moi lequel. Si j'ai aussi collé des notes sous ce message, prends-les en compte. Le plan du prof fait foi pour la structure, les sources officielles pour le fond.

Étape 1 — Fond (avant d'écrire le code)
1. Reconstitue le plan détaillé du cours dans l'ordre et avec les intitulés du prof, en y rangeant mes notes ; repère les trous.
2. Vérifie chaque définition, chiffre, date, référence, formule. Si tu peux chercher sur le web, utilise des sources primaires et récentes. Si tu ne peux pas vérifier un point, écris « à vérifier » : n'invente jamais un chiffre, une date, un article ou un auteur.
3. Quand mes notes contredisent la source, ne corrige pas en silence : prépare un encadré « Tes notes ≠ la source » (ce que j'ai noté / ce que dit la source / quoi écrire à l'examen).
4. Montre-moi en 10 lignes maximum le plan retenu et les écarts trouvés, puis enchaîne directement sur le code, sans attendre ma réponse.

Étape 2 — L'application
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

Livraison
- Si tu peux créer un fichier téléchargeable ou un aperçu (canvas, artifact), fais-le et nomme le fichier revision-[matiere].html.
- Sinon, donne le code complet dans un seul bloc, du <!DOCTYPE html> au </html>.
- Si tu risques d'être coupé par la longueur, réduis le nombre de questions plutôt que de livrer un fichier incomplet, et dis-le.
- Relis le code avant de le livrer : balises fermées, aucune erreur JavaScript, tous les onglets fonctionnent.
- Termine par : comment ouvrir le fichier, les écarts notes / sources, ce que tu n'as pas pu vérifier, ton niveau de confiance (élevé, moyen ou faible).
```

## Version collège (de la 6e à la 3e)

Même principe, consignes plus simples. À envoyer **avec les photos de ton cahier et tout ce que tu as sur le chapitre en pièces jointes**.

```text
Bonjour ! Je suis au collège et j'ai bientôt un contrôle. Je t'envoie en pièces jointes tout ce que j'ai sur ce cours : photos de mon cahier, fiches, polycopiés, exercices, PDF… Lis tout attentivement, puis fabrique-moi une application pour réviser.

Ma classe : [ex. 4e]
Mon contrôle : [ex. mardi, sur les fractions]
(Si ces lignes ne sont pas remplies, devine-les à partir de mes documents.)

ÉTAPE 1 — Comprendre et vérifier mon cours
- Lis tous mes documents. Si une photo est floue ou illisible, dis-moi laquelle.
- Remets le cours au propre, dans l'ordre de mon cahier, avec des mots simples de mon niveau.
- Vérifie ce qui est écrit. Si mes notes contiennent une erreur, ne la corrige pas en cachette : montre ce que j'avais écrit et la bonne version. Si tu n'es pas sûr de quelque chose, écris « à vérifier avec ton prof ». N'invente jamais rien.
- Écris-moi en 5 lignes maximum ce que tu as compris du cours et les erreurs trouvées, puis passe directement à l'application.

ÉTAPE 2 — L'application
Un seul fichier HTML que j'ouvre d'un double-clic, avec ces onglets :
- Accueil : un plan de révision simple, étape par étape, et ma progression.
- Cours : le cours remis au propre, avec des encadrés « À retenir », « Attention, piège » et « Erreur dans tes notes ».
- Fiche : l'essentiel à savoir par cœur, sur un seul écran.
- Flashcards : je réponds dans ma tête, je retourne la carte, je dis si je savais. Les cartes ratées reviennent.
- Quiz : des QCM corrigés tout de suite avec une explication. Les questions ratées vont dans « Mes erreurs » et reviennent jusqu'à ce que je les réussisse.
- Exercices : comme au contrôle, avec la correction détaillée cachée derrière un bouton.
- Contrôle blanc : 15 questions, un chronomètre, une note sur 20 et la correction à la fin.
Niveau : comme mon prof au contrôle, et même un peu plus dur, avec des pièges. Vise environ 20 questions de quiz, 25 flashcards et 4 exercices.

ÉTAPE 3 — Partie technique (pour toi, l'IA)
- HTML, CSS et JavaScript dans le même fichier, sans aucune ressource externe.
- Progression enregistrée dans le navigateur (localStorage, entouré de try/catch).
- Joli, coloré, gros boutons, lisible sur téléphone et sur ordinateur.
- Écris d'abord le contenu comme des données, puis le code qui les affiche.
- Dans les données, mets la bonne réponse en premier ; le code mélange l'ordre des réponses à chaque affichage (mélange de Fisher-Yates), pour qu'elle ne soit jamais toujours à la même place.
- Relis le code avant de me le donner : balises fermées, aucune erreur JavaScript, chaque onglet fonctionne.

ÉTAPE 4 — Livraison
- Si tu peux, donne-moi un fichier à télécharger nommé revision.html (ou un aperçu que je peux ouvrir).
- Sinon, donne tout le code dans un seul bloc, du <!DOCTYPE html> au </html>.
- Si c'est trop long pour toi, fais une application plus courte mais complète, et dis-le-moi.
- Termine par quelques phrases simples : comment ouvrir le fichier, les erreurs que tu as trouvées dans mes notes, et ce que je dois vérifier avec mon prof.
```
