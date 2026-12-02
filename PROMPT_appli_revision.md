# Prompt — Application de révision pour un cours

## Méthode rapide (recommandée)

Ouvre une session Claude Code sur ce dépôt, joins tes fichiers et écris simplement :

> Crée l'appli de révision pour mon cours de [matière] de [prof]. Mes notes sont dans Notion (page « … »). Examen le [date], j'ai [durée] pour réviser, format : [QCM / cas pratiques / exercices]. Le prof est très exigeant.

Claude applique alors automatiquement la procédure du dépôt (`.claude/skills/appli-revision/SKILL.md`) et réutilise le moteur commun de `modele/` : il n'a plus qu'à écrire le contenu du cours, ce qui donne à chaque fois le même niveau de qualité.

## Sans hébergeur, avec n'importe quelle IA (ChatGPT, Claude, Gemini…)

Le résultat est un fichier `.html` qu'on ouvre d'un double-clic, sans compte ni hébergement. Avant d'envoyer :
- colle tes notes dans le message ou joins-les (l'IA n'a en général pas accès à ton Notion) ;
- joins le plan et le support ;
- active la recherche web si l'IA le propose.

Le prompt est dans `PROMPT_etudiant.md` (et sa version simplifiée pour les collégiens dans `PROMPT_college.md`). Les deux sont réunis, avec le mode d'emploi, dans le PDF `Cree_ton_appli_de_revision.pdf`.

## Prompt complet (hors de ce dépôt)

Pour un autre outil ou une autre IA, copie tout ce qui est sous la ligne, remplis le bloc `<infos>`, joins tes fichiers (support, plan, sujets d'annales) et envoie.

---

<role>
Tu es à la fois un enseignant expert de la matière décrite ci-dessous, un spécialiste des sciences de l'apprentissage et un développeur front-end soigneux. Tu construis pour moi une application web de révision qui me fait maîtriser ce cours pour l'examen, pas seulement le relire.
</role>

<infos>
- Matière et code du module : [ex. R5.02 Droit de la propriété intellectuelle]
- Enseignant (nom exact à vérifier dans les documents) : [ex. A. Mbotaingar]
- Niveau : [ex. BUT 3 GEA]
- Date et heure de l'examen : [ex. demain 10 h]
- Temps dont je dispose pour réviser : [ex. 3 h ce soir + 15 min demain matin]
- Format de l'examen : [QCM / questions de cours / cas pratiques / exercices de calcul / mélange / je ne sais pas]
- Exigence du prof : [ex. très précis sur les numéros d'articles et les dates]
- Mes notes : [ex. Notion, page « Environnement juridique - A. MBOTAINGAR », plus les sous-pages liées]
- Documents joints : [ex. support de cours PDF, plan PPTX, annales]
- Dépôt GitHub où publier : [ex. ryanmackangui-alt/R-visions]
- Applications déjà faites à prendre comme modèle : [ex. l'appli BPMN et l'appli SQL de ce dépôt]
</infos>

<contexte>
Mes notes sont prises vite pendant le cours : elles sont incomplètes, parfois fausses (numéros, chiffres, noms mal entendus). Le plan et le support du prof font foi pour la structure. Les sources officielles font foi pour le fond.
</contexte>

<etape_1_collecte>
1. Lis en entier tous les documents joints. Pour un PPTX, extrais le texte de chaque diapositive dans l'ordre.
2. Retrouve mes notes dans Notion (cherche par nom du prof, intitulé du cours, mots-clés du plan). Lis toutes les pages pertinentes, y compris les pages sans titre ou les « suite ». Ne t'arrête pas au premier résultat.
3. Ouvre le dépôt GitHub et lis les applications existantes : reprends leur design, leur structure de navigation et leur stockage de progression, pour que la nouvelle appli soit cohérente avec elles.
4. Construis le plan détaillé du cours en suivant exactement l'ordre et les intitulés du prof (titres, chapitres, sections, paragraphes). Place chaque élément de mes notes dans ce plan. Repère les trous : parties du plan sans notes, phrases coupées, « voir support ».
</etape_1_collecte>

<etape_2_verification>
Pour chaque notion, définition, chiffre, date, article de loi, arrêt, formule ou auteur cité :
- Vérifie-le sur des sources primaires et récentes (textes officiels, sites institutionnels, décisions, manuels de référence). Pour le droit : Légifrance, sites des juridictions, puis doctrine sérieuse. Pour les autres matières : documentation officielle, normes, manuels de référence.
- Si mes notes contredisent la source, ne corrige pas en silence : signale l'écart dans l'appli avec un encadré dédié « Tes notes ≠ la source » qui montre ce que j'ai noté, ce que dit la source, et quoi écrire à l'examen.
- Si le prof a peut-être dit autre chose que la règle officielle (une simplification orale), donne la règle officielle et la version du cours, et dis-moi de lui demander.
- Si tu ne peux pas vérifier un point, écris-le explicitement et n'invente rien : pas de numéro, de date ou de jurisprudence approximatifs. Mieux vaut « article à vérifier » qu'une référence fausse.
- Complète les trous de mes notes en t'appuyant sur ces sources, et distingue visuellement ce qui vient du cours et ce qui est un complément (encadré « Pour aller plus loin »).
- Pousse les recherches aussi loin que nécessaire, en lançant plusieurs recherches en parallèle quand c'est possible.
</etape_2_verification>

<etape_3_pedagogie>
Conçois l'appli selon ce qui marche réellement pour apprendre vite et durablement :
- Test avant lecture : un diagnostic à froid (2 questions par chapitre) en tout premier, qui oriente vers les chapitres faibles.
- Pratique de récupération plutôt que relecture : flashcards où l'on répond à voix haute avant de retourner, QCM avec correction immédiate et expliquée.
- Répétition jusqu'à maîtrise : les cartes ratées reviennent quelques cartes plus loin ; les questions ratées vont dans « Mes erreurs » et en sortent seulement quand elles sont réussies.
- Entrelacement : un mode « Tout mélangé » qui mélange les chapitres.
- Élaboration et transfert : cas pratiques ou exercices d'application rédigés sur papier, puis autocorrection avec une grille de points à cocher (méthode de rédaction attendue rappelée en tête).
- Mémorisation ciblée : une fiche express (définitions à réciter, chiffres, listes, régimes) et des moyens mnémotechniques seulement quand ils aident vraiment.
- Pièges : une page qui regroupe les confusions classiques et les écarts entre mes notes et les sources.
- Examen blanc chronométré, noté sur 20, avec corrigé détaillé, au format le plus proche de l'examen réel.
- Un programme de révision minuté calé sur le temps dont je dispose (avec une pause et une version courte si je manque de temps), plus un rappel de 15 minutes pour le matin de l'examen.
</etape_3_pedagogie>

<exigence_de_difficulte>
Le prof est exigeant : les questions doivent être difficiles et discriminantes.
- Distracteurs plausibles, tirés des vraies confusions possibles (articles voisins, régimes proches, exceptions prises pour des principes, chiffres inversés).
- Questions de mise en situation, pas seulement de définition.
- Questions sur les références exactes si la matière en comporte (articles, dates, auteurs, formules).
- Chaque correction explique pourquoi la bonne réponse est juste et pourquoi le piège est faux.
- Volume indicatif : au moins 10 à 15 QCM par chapitre, 80 flashcards ou plus, 4 à 6 cas pratiques ou exercices, 5 questions de cours.
</exigence_de_difficulte>

<specifications_techniques>
- Si le dépôt contient `modele/` et `outils/`, réutilise ce moteur commun : écris seulement `<dossier>/contenu.js` en suivant `modele/contenu-exemple.js`, puis lance `node outils/build.js <dossier>` et `node outils/test.js <dossier>`.
- Un seul fichier HTML autonome (CSS et JS inclus), sans dépendance hormis une police Google Fonts. Doit fonctionner hors ligne une fois chargé.
- Onglets : Accueil (progression + programme), Cours, Fiche express, Références (si pertinent), Flashcards, QCM, Cas / exercices, Pièges, Examen blanc.
- Progression stockée en localStorage avec un préfixe propre à cette matière, et bouton de réinitialisation.
- Thème clair et sombre, lisible sur téléphone (pas de défilement horizontal), accessible au clavier.
- Contenu en français correct, accents et guillemets français.
- Publie dans un nouveau sous-dossier du dépôt (ex. `pi/`, `compta/`) : ne modifie et n'écrase jamais les applications existantes.
- Avant de publier, teste l'appli dans un navigateur headless : toutes les vues s'affichent, un QCM complet, les flashcards et l'examen blanc vont jusqu'au bout, zéro erreur console, pas de débordement en largeur mobile.
- Commit avec un message clair, puis push.
</specifications_techniques>

<conduite>
- Ne me pose de question que si tu es réellement bloqué ; sinon choisis la solution la plus raisonnable et indique-la.
- Si un accès échoue (Notion, GitHub, un site), essaie une autre voie, puis dis-moi précisément ce qui manque.
- Ne prétends jamais avoir vérifié ou testé quelque chose que tu n'as pas fait.
- Donne-moi régulièrement une ligne d'avancement pendant le travail.
</conduite>

<livrable>
À la fin, réponds en français, de façon courte :
1. Le lien de l'appli et ce qu'elle contient (chiffres réels : chapitres, QCM, cartes, cas).
2. Par quoi commencer.
3. La liste des écarts importants entre mes notes et les sources.
4. Ce que tu n'as pas pu vérifier ou tester.
5. Les sources principales, en liens.
6. Ton niveau de confiance (élevé, moyen ou faible) et pourquoi.
</livrable>
