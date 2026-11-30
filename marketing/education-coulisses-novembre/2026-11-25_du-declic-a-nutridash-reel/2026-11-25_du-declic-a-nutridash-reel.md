=== BRIEF REEL — 25/11/2026 — Du déclic à NutriDash ===

[ANGLE] Coulisses : du kilo en trop au fichier Excel, puis à une application qui tient en une phrase. Transposition du post du 24/11 (« Le déclic »), publié le lendemain. Jour 2 de la campagne « Éducation nutrition + coulisses fondateur ».

[HOOK 0-1 s] « Deux étés. » en mots géants plein cadre dès la première image, tic-tac et impact sonore dès 0 s.

[TYPE ET DURÉE] Chiffre choc, 3 éléments (« +10 kg », « 1 fichier Excel », « 1 phrase ») en construction bande-annonce. Durée rendue : 24,9 s (40 temps à 100 BPM, 0,6 s par temps, plus la reprise de boucle), contre ~21 s annoncés à la proposition : les cartes plus longues sont nécessaires pour laisser lire les phrases (reste dans la cible 20 à 30 s).

[MOTEUR] **Hyperframes seul** (bande-annonce cinéma, générateur `generateurs/bande-annonce/`). Aucun écran animé : les captures de la landing et de l'app sont des images fixes posées sur des cartes. Moteur confirmé à la validation du tableau du 24/11/2026.

[FORMAT] 1080x1920, 30 fps, vertical 9:16.
Zones sûres : aucun texte ni bouton dans les ~250 px du haut ni les ~340 px du bas.

[TON BRAG] preset « cinematic ». Direction créative : une confidence sobre, des cartes qui claquent, pas de triomphalisme.

[DIRECTION ARTISTIQUE] Bande-annonce cinéma.
- Style visuel : bande-annonce cinéma (cartes plein cadre, faux letterbox, grain).
- Typographie et mise en page : mots géants plein cadre (DM Sans), aplats vert forêt, saumon et noir.
- Mouvement : coupes sèches, flash et pause visuelle à la rupture, poussée lente sur les captures.
- Palette et fond : noir et cartes de couleur franches (vert forêt #2D6A4F, saumon #E07A5F, blanc cassé #F7F8F3 pour le texte).
- Musique et sound design : piste « cinéma » synthétisée (`synth-musique.py`, 100 BPM, graine 25), famille de SFX cinéma. Jamais de silence de la musique : la rupture passe par un flash et un impact.
- Structure : bande-annonce.
Écart avec le Reel précédent (23/11, cinématique sombre, Remotion) : style, typographie, mouvement, musique/SFX, structure (5 dimensions sur 6) ; palette noire identique. Écart avec le suivant (27/11, clair doux) : 6 sur 6 attendues.

[CONSTRUCTION]
- Hook (0 à 2,4 s) : « Deux étés. » + tic-tac.
- Bloc 1 (2,4 à 6 s) : chiffre « +10 kg » sur carte saumon, sous-texte « pris en deux étés ».
- Bloc 2 (6 à 9,6 s) : « Là, j'ai dit stop. » sur noir.
- Rupture (9,6 à 10,8 s) : flash blanc teinté et impact, pause visuelle.
- Bloc 3 (10,8 à 15,6 s) : « Un fichier Excel. » avec la carte « 03 · Le fichier » en capture fixe, poussée lente.
- Bloc 4 (15,6 à 18,6 s) : « Les formules. Chaque repas pesé. »
- Teaser (18,6 à 19,8 s) : « Et si une phrase suffisait ? »
- Chute (19,8 à 22,2 s) : « 1 phrase » + capture fixe de la saisie « 150 g de riz, 100 g de poulet, légumes vapeur » → résultat, drop et son plus fort.
- Finale (22,2 à 24 s) : logo NutriDash, « NutriDash » et « Essaie 7 jours gratuits », retour sur « Deux étés. » pour la boucle.

[STORYBOARD]
Scène 1 — Hook — 2,4 s : « Deux étés. » mots géants blancs sur noir.
Scène 2 — +10 kg — 3,6 s : carte saumon, « +10 kg », « pris en deux étés ».
Scène 3 — Stop — 3,6 s : « Là, j'ai dit stop. » sur noir.
Scène 4 — Rupture — 1,2 s : flash et impact.
Scène 5 — Excel — 4,8 s : « Un fichier Excel. » + carte « 03 · Le fichier » (capture recadrée).
Scène 6 — Formules — 3 s : « Les formules. Chaque repas pesé. »
Scène 7 — Teaser — 1,2 s : « Et si une phrase suffisait ? »
Scène 8 — Chute — 1,2 s : « 1 phrase. » + capture de la saisie IA (zone de texte « 150 g de riz, 100 g de poulet, légumes vapeur »).
Scène 8 bis — Résultat — 1,8 s : capture du récapitulatif (riz cuit, poulet grillé, légumes vapeur, total), légende « Calories et protéines, aliment par aliment. ».
Scène 9 — Finale — 3,6 s : logo et « NUTRIDASH » (1,8 s), puis bouton « Essaie 7 jours gratuits » et nutridash.fr (1,8 s).

[TEXTE EXACT À L'ÉCRAN]
- « Deux étés. » (landing, « Plus de 10 kg en deux étés »)
- « +10 kg » / « pris en deux étés » (landing, chiffres de « Mon histoire »)
- « Là, j'ai dit stop. » (landing, « 01 · Le déclic »)
- « Un fichier Excel. » (landing, « 03 · Le fichier », « Mon fichier Excel. »)
- « Les formules. Chaque repas pesé. » (landing : « J'y ai écrit toutes les formules et j'ai commencé à peser tout ce que je mangeais. »)
- « Et si une phrase suffisait ? » (accroche libre, transition)
- « 1 phrase » (landing, « pour décrire un repas aujourd'hui »)
- « Calories et protéines, aliment par aliment. » (app, récapitulatif de saisie)
- « NUTRIDASH » / « nutridash.fr » (marque, landing)
- « Essaie 7 jours gratuits » (landing)

[MATIÈRE PRODUIT] Visuels fournis, fixes, recadrés sans déformation : `Images/Screenshot app/Landing page/Desktop-Landing - mon histoire.png` (cartes 02 et 03 uniquement, sans bandeau noir ni bouton flottant) et `Images/Screenshot app/Ajout repas/Mobile-Ajout repas - estimation IA.png` (zone de saisie et récapitulatif, valeurs de démonstration non reprises dans le texte). Aucun −9 kg à l'écran (réservé au post du 30/11) : ne pas utiliser la capture « mon histoire resultat ». Aucune donnée d'utilisateur réel.

[SOUS-TITRES] Oui, incrustés : les textes ci-dessus sont les sous-titres.

[VOIX OFF] Non (décision du projet du 03/11/2026, non reproposée). Pas de clé `voiceover` dans la spec ; musique et effets seulement.

[AUDIO] Niveau Premium. Musique originale synthétisée « cinéma », 100 BPM, graine 25, sans coupure ; SFX cinéma : tic-tac (hook), impact (cartes), flash (rupture), drop (chute). Mixage cible -14 LUFS. Pas de piste brag.

[BOUCLE] Oui : la dernière image revient sur « Deux étés. ».

[COVER] 3,3 s : carte « +10 kg » entièrement lisible.

[À REVÉRIFIER] Le jour du rendu : textes de la landing en production (+10 kg, deux étés, « 03 · Le fichier »), « 7 jours gratuits » et le prix si cité. Aucun chiffre de base de données.

=== LÉGENDE ===
Deux étés, plus de 10 kg, un fichier Excel. 🎬 En 24 secondes, voilà comment est né NutriDash.

Après le déclic, j'ai écrit toutes les formules moi-même et pesé chaque repas. Ça marchait, mais c'était long. Alors j'ai voulu que décrire un repas tienne en une phrase.

Enregistre ce Reel et dis-moi en commentaire : ton déclic à toi, c'était quoi ?

=== HASHTAGS ===
#NutriDash #MonHistoire #CoulissesDeLApp #FichierExcel #HabitudesAlimentaires
