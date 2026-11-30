# Profil Reel — NutriDash

Créé le 23/10/2026 (campagne `lancement-v2-octobre`). Aucun Reel vidéo produit auparavant : le fichier `2026-07-13_calcul-bmr-tdee-reel.png` de juillet est une image fixe.

- **Niveau de production** : Premium (musique, SFX et sound design, téléphone, typographie cinétique, fond cinématique).
- **Matières produit autorisées** : captures V2 fournies (`Images/Screenshot app/V2/`, compte de démo fictif) · écrans recréés avec texte · graphisme seul. Enregistrement réel de l'app : non autorisé pour l'instant.
- **Stratégie de variation** : par type de Reel, avec alternance (jamais trois Reels de même matière à la suite).
- **Musique** : **musiques originales synthétisées** par `scripts/synth-musique.py` du skill (aucune licence tierce ; les 5 pistes de la bibliothèque brag, toutes du même pack, ne sont plus utilisées : pack déjà employé sur un autre projet et licence non vérifiée). Un style, un tempo, une transposition et une graine par Reel. Pistes générées : `composition/assets/music/bed.mp3` de chaque Reel.
- **Identité** (lue dans `documentation/design/NutriDash-Design-V2.md` et la landing) : vert forêt #2D6A4F, vert profond #10201A, saumon #E07A5F, menthe #D8F3DC, blanc cassé #F7F8F3, texte #1A2E22 ; DM Sans (titres) et Inter (texte) ; logo `Images/Logos/logo-nutridash-monogramme-N - transparent.png`.
- **Durée cible** : 20 à 30 s, durée exacte calculée par `references/types-et-durees.md`.
- **Styles autorisés** : tous les styles compatibles (cinématique sombre, clair doux, bande-annonce cinéma, fausse messagerie, affiche éditoriale + gros chiffre, écran partagé). Carte animée et croquis tableau noir non retenus pour NutriDash.
- **Moteur de rendu** (décision du 30/10/2026, confirmée au tableau du 02/11/2026) : Remotion pour tout Reel qui montre l'écran de l'app animé, Hyperframes (brag) pour le graphisme seul. **Licence Remotion : éligibilité de la structure confirmée par l'utilisateur le 03/11/2026** (réponse « oui » à la question d'éligibilité à la licence gratuite des petites structures).
- **Voix off** : possible, décidée Reel par Reel (texte validé par l'utilisateur avant tout rendu). Voix de marque `homme_chaleureux` adoptée le 02/11/2026 (`marketing/voix-marque.json`) : homme, adulte, timbre grave, ton chaleureux, diction conversationnelle, débit naturel (1,0), moteur VoxCPM2 (Apache-2.0 selon la fiche, à relire avant publication), hauteur mesurée 172 Hz. **Décision du 03/11/2026 : voix off abandonnée pour les trois Reels de `conversion-essai-gratuit-novembre`** (génération VoxCPM2 en un seul appel > 905 s sur cette machine, erreur 503 deux fois) ; ces Reels sont sans voix. Ne reproposer une voix qu'à la demande de l'utilisateur.
- **Préférences de montage** (retours du 23/10/2026) : **jamais de coupure ni de silence de la musique** (`"silence_rupture": false` en messagerie ; la rupture passe par un flash, un impact ou une pause visuelle) ; **chaque Reel a une accroche en gros texte visible dès la première image, avec du mouvement et du son dès 0 s** (`hook`) ; décor et sons neutres (`"decor": "neutre"`).
- **Dynamisme** (retour du 23/10/2026) : le style « affiche » (très calme) a été jugé trop simple pour un Reel de clôture ; préférer la bande-annonce ou la cinématique sombre pour un chiffre choc.
- **Voix** : tutoiement dans les accroches et les légendes ; les textes recopiés de l'app (réponses de l'assistant, étapes de réflexion) gardent le « vous » de l'app.

## Empreintes (6 dimensions)

| Reel | Style | Typo et mise en page | Mouvement | Palette et fond | Musique et SFX | Structure |
|---|---|---|---|---|---|---|
| 2026-10-26 estimation | cinématique sombre | titre en 2 lignes + pastilles numérotées | balayages et bascules | noir et vert profond (sombre) | énergique (120 BPM) · SFX interface | standard en 6 temps |
| 2026-10-29 assistant | fausse messagerie | bulles de conversation | défilement de messages | neutres clairs (crème, menthe) | chaleureuse (96 BPM) · SFX messagerie | conversation |
| 2026-11-01 7 jours | bande-annonce cinéma | mots géants plein cadre | coupes sèches et chocs | cartes de couleurs franches sur noir | énergique (112 BPM, ré mineur) · SFX cinéma | bande-annonce |
| 2026-11-04 resto | clair doux (Remotion) | titre 2 lignes + pastilles 1 à 4 | fondus, poussées lentes, saisie | crème et menthe | chaleureux (96 BPM) · SFX interface | pas à pas |
| 2026-11-06 régularité | cinématique sombre (Remotion) | titre 2 lignes + pastilles 1 à 4 | balayages et bascules | noir et vert profond | cinéma (84 BPM) · SFX cinéma | pas à pas |
| 2026-11-08 accueil | clair doux (Remotion) | titre 2 lignes + pastilles 1 à 5 | poussée lente, anneaux | crème et menthe | énergique (108 BPM, +2) · SFX interface | liste |

Voisins : 26/10 → 29/10 : 6 dimensions sur 6 différentes. 29/10 → 01/11 : 6 sur 6 différentes (la palette passe du clair aux cartes de couleur sur noir).

- **2026-11-18 quatre façons (campagne `fidelisation-routine-novembre`)** : clair doux (Remotion, mode `ecrans`) · titre 2 lignes + pastilles 1 à 4 · fondus et poussées lentes, clics animés · crème et menthe · chaleureux 96 BPM (+3, graine 21) · SFX interface · liste. Voisin précédent 15/11 (cinématique sombre) : 5 dimensions sur 6 changent (SFX identiques).
- **2026-11-21 weekend (campagne `fidelisation-routine-novembre`)** : bande-annonce cinéma (Hyperframes, copie projet du générateur avec carte `shot`) · mots géants plein cadre sur aplats vert forêt, saumon et noir · coupes sèches, flash et pause visuelle à la rupture, poussée lente sur la capture · noir et cartes de couleur · cinéma 104 BPM (+4, graine 34) · SFX cinéma · bande-annonce. Voisin précédent 18/11 (clair doux) : 6 dimensions sur 6 changent ; voisin suivant 23/11 (cinématique sombre) : 5 sur 6 (palette noire identique).
- **2026-11-23 routine en 3 gestes (campagne `fidelisation-routine-novembre`)** : cinématique sombre (Remotion, mode `ecrans`) · titre 2 lignes + pastilles 1 à 3 · balayages et bascules, clics animés, anneau qui se vide · vert profond et saumon · énergique 108 BPM (sol mineur, graine 47) · SFX interface · pas à pas. Voisin précédent 21/11 (bande-annonce) : 5 dimensions sur 6 changent (palette noire identique).

- **Campagne `education-coulisses-novembre` (briefs écrits le 24/11/2026, rendu à la demande, sans voix off)** :
  - 2026-11-25 du déclic à NutriDash : bande-annonce cinéma (Hyperframes, graphisme et captures fixes) · mots géants plein cadre · coupes sèches, flash à la rupture · noir et cartes de couleur · cinéma 100 BPM (graine 25) · SFX cinéma · bande-annonce. Voisin précédent 23/11 (cinématique sombre) : 5 dimensions sur 6 changent (palette noire identique).
  - 2026-11-27 sport et budget du jour : clair doux (Remotion, mode `ecrans`) · titre 2 lignes + pastilles 1 à 4 · fondus et poussées lentes, clics animés · crème et menthe · chaleureux 92 BPM (graine 61) · SFX interface · pas à pas. Voisin précédent 25/11 : 6 sur 6 changent.
  - 2026-11-29 assiette détaillée : cinématique sombre (Remotion, mode `ecrans`) · titre 2 lignes + pastilles 1 à 5 · balayages et bascules, clics animés · vert profond et saumon · énergique 112 BPM (graine 29) · SFX interface · standard en 6 temps. Voisin précédent 27/11 : 4 sur 6 changent (typographie et SFX identiques).

