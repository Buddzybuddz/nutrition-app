=== BRIEF REEL — 23/11/2026 — La routine en 3 gestes ===

[ANGLE] Une nouvelle semaine ne demande pas de tout changer : trois gestes (ouvre, ajoute, regarde) suffisent à reprendre le fil de ta routine. Transposition du post du 23/11 (publié le même jour), reformulée à la validation du 17/11/2026 pour ne pas doubler le Reel du 08/11 (« Ta journée à l'ouverture de l'app : anneaux et étapes ») : ici on montre la boucle des trois gestes, pas la description de l'écran d'accueil.

[HOOK 0-1 s] Gros texte dès la première image, avec mouvement et son dès 0 s : « Lundi. Même routine. »

[TYPE ET DURÉE] Parcours en étapes : 3 étapes (ouvre, ajoute, regarde) + finale. Durée recalculée ≈ 22,2 s (108 BPM, 1 temps = 0,556 s ; hook 4 temps, étapes de 9, 9 et 10 temps, finale 8 temps = 40 temps ; l'étape 3 est la chute). Au planning : 20–30 s.

[MOTEUR] Remotion seul (écrans recréés animés : tableau de bord, saisie, anneau qui se vide), appareil « telephone », mise en scène par défaut (de face, aéré, clics animés). Licence Remotion confirmée le 03/11/2026. Validé le 17/11/2026.

[FORMAT] 1080x1920, 30 fps, vertical 9:16. Zones sûres : aucun texte ni bouton dans les ~250 px du haut ni les ~340 px du bas.

[TON BRAG] (Remotion : direction créative seulement) Calme et régulier, « on reprend le fil ».

[DIRECTION ARTISTIQUE] Style retenu : cinématique sombre (`"theme": "sombre"`, `"mode": "ecrans"`, un écran par étape).
- Style visuel : cinématique sombre (Remotion), parcours.
- Typographie et mise en page : titre en 2 lignes + pastilles numérotées 1 à 3.
- Mouvement : balayages et bascules de cadre (téléphone toujours de face), flash saumon à la rupture, clics animés.
- Palette et fond : vert profond (#10201A → #2D6A4F), accents saumon (#E07A5F) et menthe (#D8F3DC) (famille « noir »).
- Musique et sound design : énergique, 108 BPM, sol mineur · SFX interface. Piste originale par `synth-musique.py`, graine dédiée.
- Structure : pas à pas (parcours).
Écart avec le Reel précédent (21/11, bande-annonce) : style visuel, typographie et mise en page, mouvement, musique/SFX, structure changent (5 dimensions sur 6) ; la palette (noir) est identique. Mise en page distincte des Reels sombres du 11/11 et du 15/11 (pastilles verticales à gauche, pas de mots géants plein cadre).

[CONSTRUCTION] Rythme du cinématique sombre (108 BPM) :
- Hook (0–2,2 s) : « Lundi. » / « Même routine. »
- Étape 1 (2,2–7,2 s, 9 temps) : « Ouvre » : le tableau de bord (anneaux, étapes du jour).
- Étape 2 (7,2–12,2 s, 9 temps) : « Ajoute » : clic sur « + », saisie d'un repas, « Ajouter le repas ».
- Rupture (≈ 12,2 s) : flash saumon, coup de zoom.
- Teaser : autocollant « le dernier geste » juste avant la chute.
- Étape 3 / chute (12,2–17,8 s, 10 temps) : « Regarde » : l'anneau « kcal restantes » se met à jour, l'étape Déjeuner passe à cochée.
- Finale (17,8–22,2 s, 8 temps) : « Nouvelle semaine, même routine. », logo NutriDash, retour sur la 1re image.

[STORYBOARD]
Scène 1 — Hook — 2,2 s : fond vert profond, bokeh doux, titre en deux lignes : « Lundi. » / « Même routine. »
Scène 2 — Étape 1 « Ouvre » — 5,0 s : écran « Tableau de bord » : « Aujourd'hui », anneau « kcal restantes » et anneau « g restants », carte « Étapes du jour » (Pesée, Petit-déj., Déjeuner, Dîner) ; bulle « Ton tableau de bord ».
Scène 3 — Étape 2 « Ajoute » — 5,0 s : clic sur le bouton « + » de la barre du bas, l'écran « Saisie Journalière » s'ouvre, la saisie s'écrit : « Déjeuner : 150 g de riz, 100 g de poulet, légumes vapeur », clic sur « Ajouter le repas » ; bulle « Un repas, un geste ».
Scène 4 — Étape 3 « Regarde » — 5,6 s : retour au tableau de bord, l'anneau « kcal restantes » diminue, l'étape « Déjeuner » se coche ; bulle « Ce qu'il te reste ».
Scène 5 — Finale — 4,4 s : « Nouvelle semaine, même routine. », logo NutriDash, retour sur « Lundi. Même routine. »

[TEXTE EXACT À L'ÉCRAN]
- « Lundi. » / « Même routine. » (accroche)
- Pastilles : « Ouvre », « Ajoute », « Regarde »
- Bulles : « Ton tableau de bord », « Un repas, un geste », « Ce qu'il te reste »
- Écrans recréés (textes de l'app) : « Tableau de bord », « Aujourd'hui », « kcal restantes », « g restants », « Étapes du jour », « Pesée », « Petit-déj. », « Déjeuner », « Dîner », « Saisie Journalière », « Ajouter le repas », barre « ACCUEIL · SUIVI · IA · PROFIL » (source : captures `Mobile-Tableau de bord.png` et `Mobile-Ajout repas - saisie.png`)
- Finale : « Nouvelle semaine, même routine. » (reprise du titre du post, ton de marque)

[MATIÈRE PRODUIT] Écrans recréés avec texte (Remotion), d'après `Mobile-Tableau de bord.png` et `Mobile-Ajout repas - saisie.png` (vérifiées le 17/11/2026). Stand-ins fictifs, à signaler : saisie du déjeuner de démonstration (riz-poulet) ; chiffres des anneaux (par exemple 896 kcal restantes, 54 g restants, repris de la capture) de démonstration, pas cités comme des résultats réels. Ne pas recréer le bandeau « Pesée enregistrée : 72.7 kg » ni le compteur d'estimations. Aucune date de démo (« lundi 2 novembre ») ne doit apparaître.

[SOUS-TITRES] Oui, incrustés.

[VOIX OFF] Non (décision du 03/11/2026 : voix off abandonnée pour ce projet, à ne reproposer que sur demande). Musique et effets seulement.

[AUDIO] Niveau Premium. Musique originale énergique par `synth-musique.py` (108 BPM, sol mineur, graine dédiée) ; SFX interface (clic, ping, frappes) ; léger impact à la rupture ; pas de silence ; mixage -14 LUFS.

[RENDU] Fait le 17/11/2026 : `2026-11-23_nouvelle-semaine-meme-routine-reel.mp4`, 22,3 s, 1080x1920, 30 fps, -14,1 LUFS, pic -1,3 dBFS (contrôle d'export : tout OK). Musique `synth-musique.py` énergique, 108 BPM, transposition -2 (sol mineur), graine 47. Écrans recréés : tableau de bord (anneau « kcal restantes » et carte « Étapes du jour »), saisie du déjeuner, retour au tableau de bord avec l'anneau et l'étape mis à jour. Chiffres (896 puis 276 kcal restantes) de démonstration ; ni date de démo, ni compteur de quota, ni bandeau de pesée à l'écran. Cover à 0,5 s.

[BOUCLE] Oui : la dernière image rejoint « Lundi. Même routine. ».

[COVER] 0,5 s : titre « Lundi. Même routine. » entièrement visible.

[À REVÉRIFIER] Les libellés des écrans recréés (tableau de bord, saisie) par rapport à l'app le jour du rendu ; l'absence de toute date de démo et de tout compteur de quota à l'écran.

=== LÉGENDE ===
Lundi : pas besoin de tout changer, 3 gestes suffisent. ☀️

Tu ouvres ton tableau de bord, tu ajoutes ton repas, tu regardes ce qu'il te reste. Une nouvelle semaine, la même routine : c'est elle qui fait la régularité.

Enregistre ce Reel pour un lundi où l'élan manque.

=== HASHTAGS ===
#NutriDash #RoutineQuotidienne #DebutDeSemaine #SuiviAlimentaire
