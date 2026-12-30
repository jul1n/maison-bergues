# Maisons de Bergues, Gravelines, Wormhout et Dunkerque (deux maisons)

Le sélecteur en haut de page passe d'une maison à l'autre en gardant le même onglet. Bergues est à la racine, Gravelines dans `gravelines/`, Wormhout dans `wormhout/`, Dunkerque dans `dunkerque/` (45 rue Bir Hakeim), `poilus/` (111 rue des Poilus) et `kleber/` (39 avenue Kléber). La voiture a sa page dans `b10/`.

Le site est publié sur https://2003.cosmics.fr/maquettes/ ; l'ancienne adresse GitHub Pages y renvoie, vers la même page et le même onglet. Il est relié à la liste des maisons en vente (bouton ☰).

Onglet « Prix » : `js/prix.js` lit `maisons.json` (annonces, position exacte, isolation, risques, commodités ; l'estimation est réservée et ne figure que chiffrée sur 2003.cosmics.fr). Ce fichier est calculé avec l'outil localiser.cosmics.fr ; il est refait à chaque publication sur 2003.cosmics.fr. Sources : ventes DVF, DPE de l'Ademe, Géorisques, Géoportail de l'urbanisme, OpenStreetMap (ODbL).

## Bergues

Maquette 3D (actuel et projet), photos, plans et carte d'une maison de ville.

- `index.html` : le site, sans compilation (three.js est dans `js/`, avec un rendu de secours sans WebGL)
- `maison.json`, `tex/` : géométrie, textures et lumière précalculée
- `projet.json` : modèle du projet (l'ancienne V4 ; le projet d'origine, la V2 et la V3 restent dans l'historique Git)
- `photos/` : photos des annonces (notaire, Laforêt, Orpi) et fond de carte IGN
- `plans/` : dessins SVG et planches A3 au 1:100

En local : `python3 -m http.server`, puis http://localhost:8000

Contour mesuré sur le cadastre, à 20-50 cm près. Cloisons et hauteurs estimées d'après des photos.

## Gravelines

Même structure dans `gravelines/`, avec deux modèles (`maison.json` actuel, `meuble.json` meublé). `photos/01.jpg` à `12.jpg` : photos de l'annonce ; `vue-*.jpg` : mêmes vues dans la maquette. Contour relevé sur le cadastre, ouvertures sur rue d'après une vue de la façade, cloisons déduites des photos. Carte : données © les contributeurs OpenStreetMap (ODbL).

## Wormhout

Même structure dans `wormhout/`, avec deux modèles (`maison.json` actuel, `projet.json` version famille). `photos/01.jpg` à `11.jpg` : photos de l'annonce ; `vue-*.jpg` : mêmes vues dans la maquette ; `a*.jpg` et `f*.jpg` : comparaisons actuel et version famille. Plan déduit des surfaces par pièce publiées par l'agence et des photos ; façades et toiture supposées. Carte : d'après OpenStreetMap, © les contributeurs OpenStreetMap (ODbL).

## Dunkerque

45 rue Bir Hakeim, Malo-les-Bains. Même structure dans `dunkerque/`, avec deux modèles : `maison.json` (état actuel) et `projet.json` (version famille, lumières `tex/PL*.jpg`). Les deux partagent les murs et l'escalier. `photos/a-*.jpg` et `f-*.jpg` : mêmes cadrages dans les deux versions. `photos/01.jpg` à `12.jpg` : photos des annonces ; `vue-01.jpg` à `vue-12.jpg` : mêmes vues dans la maquette, au même cadrage. `plans/` : trois niveaux, coupe, cour en version famille, plan de masse et quartier.

- Sûr : contour et parcelle (cadastre, BR 228, 98 m²), façade (modelée d'après une vue de la rue), place des pièces du rez-de-chaussée et de la suite (photos).
- Déduit : premier escalier, d'après les manteaux visibles derrière la porte noire de la cuisine.
- Idée de décor, pas un projet technique : la version famille (deux enfants, 2 et 7 ans, cour comprise).
- Supposé : second escalier, porte de cave, cloisons du 1er côté rue, plan du 2e étage, pentes du toit, hauteurs, cave, aspect des pièces sans photo.
- Surfaces par pièce : fiche de l'agence Inovimo, réf. VM2161. Surface de 118,4 m² et énergie : DPE de l'Ademe, août 2026.
- Prix voisins : ventes DVF 2024 et 2025, État. Risques : Géorisques et Géoportail de l'urbanisme. Distances à pied : IGN. Carte : © les contributeurs OpenStreetMap (ODbL).

## Rue des Poilus

111 rue des Poilus, Dunkerque (adresse probable). Même structure dans `poilus/`, avec un seul modèle : `maison.json` (état actuel). `photos/01.jpg` à `13.jpg` : photos de l'annonce ; `vue-01.jpg` à `vue-13.jpg` : mêmes vues dans la maquette, au même cadrage. `plans/` : trois niveaux, coupe, plan de masse et quartier, calculés à partir des cotes de la maquette.

- Sûr : parcelle BR 283 et contour (cadastre), façade (modelée d'après une vue de la rue), pièces visibles sur les photos.
- Supposé : cloisons du haut, plusieurs portes, hauteurs, pentes du toit, intérieur des toilettes. La cave n'est pas modélisée.
- Surface, énergie et prix : annonce Efficity du 24 décembre 2026. Distances à vol d'oiseau, mesurées sur le plan. Carte : © les contributeurs OpenStreetMap (ODbL).

## Avenue Kléber

39 avenue Kléber, Dunkerque. Même structure dans `kleber/`, avec un seul modèle : `maison.json`. `photos/01.jpg` à `15.jpg` : photos de l'annonce ; `vue-01.jpg` à `vue-15.jpg` : mêmes vues dans la maquette, au même cadrage. `plans/` : trois niveaux, coupe, plan de masse et quartier.

- Sûr : adresse, parcelle BR 59 et son contour (cadastre), pièces visibles sur les photos.
- Supposé : longueur de l'aile (estimée d'après les photos), accès intérieur à la terrasse, sens de l'escalier extérieur, cloisons entre le dressing et la douche, pentes du toit. Les toilettes du rez-de-chaussée et la cave ne sont pas modélisées.
- Surface, énergie et prix : annonce Inovimo de décembre 2026. Distances à vol d'oiseau. Carte : © les contributeurs OpenStreetMap (ODbL).

## Leapmotor B10

Voiture à l'échelle 1 (4,515 × 1,885 × 1,655 m), à choisir en haut de la vue 3D de chaque maison : dans le garage à Bergues et Gravelines, dans la rue à Wormhout et dans les deux maisons de Dunkerque. `b10/` montre la voiture seule, avec six teintes et deux selleries.

- `b10/b10.bin` : maillage pour le site (positions, normales, ombre propre)
- `b10/leapmotor-b10.glb` et `b10/leapmotor_b10_couleurs-1.0.0.zip` : voiture et module de couleurs pour Blender
- `js/b10.js` : lecture du modèle, teintes et matières ; `js/voiture.js` : choix de la voiture dans une maison
- Lien direct vers la voiture dans une maison : `?b10#visite`

Modèle reconstruit d'après des photos. Teintes approchées, mesurées sur des images à l'écran.
