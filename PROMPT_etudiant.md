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
