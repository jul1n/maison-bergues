# Maisons de Bergues, Gravelines et Wormhout

Le sélecteur en haut de page passe d'une maison à l'autre en gardant le même onglet. Bergues est à la racine, Gravelines dans `gravelines/`, Wormhout dans `wormhout/`.

## Bergues

Maquette 3D (actuel, projet, V2, V3, V4), photos, plans et carte d'une maison de ville.

- `index.html` : le site, sans compilation (three.js est dans `js/`, avec un rendu de secours sans WebGL)
- `maison.json`, `tex/` : géométrie, textures et lumière précalculée
- `projet.json`, `v2.json`, `v3.json`, `v4.json` : modèles du projet d'origine et de ses versions
- `photos/` : photos des annonces (notaire, Laforêt, Orpi) et fond de carte IGN
- `plans/` : dessins SVG et planches A3 au 1:100

En local : `python3 -m http.server`, puis http://localhost:8000

Contour mesuré sur le cadastre, à 20-50 cm près. Cloisons et hauteurs estimées d'après des photos.

## Gravelines

Même structure dans `gravelines/`, avec deux modèles (`maison.json` actuel, `meuble.json` meublé). `photos/01.jpg` à `12.jpg` : photos de l'annonce ; `vue-*.jpg` : mêmes vues dans la maquette. Contour relevé sur le cadastre, ouvertures sur rue d'après une vue de la façade, cloisons déduites des photos. Carte : données © les contributeurs OpenStreetMap (ODbL).

## Wormhout

Même structure dans `wormhout/`, avec deux modèles (`maison.json` actuel, `projet.json` version famille). `photos/01.jpg` à `11.jpg` : photos de l'annonce ; `vue-*.jpg` : mêmes vues dans la maquette ; `a*.jpg` et `f*.jpg` : comparaisons actuel et version famille. Plan déduit des surfaces par pièce publiées par l'agence et des photos ; façades et toiture supposées. Carte : d'après OpenStreetMap, © les contributeurs OpenStreetMap (ODbL).
