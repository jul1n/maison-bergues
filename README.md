# Maison en 3D

Maquette 3D d'une maison de ville, avec plans, façades et coupe.

- `index.html` : le site, sans compilation (three.js est chargé depuis jsDelivr)
- `maison.json`, `tex/` : géométrie, textures et lumière précalculée
- `plans/` : dessins SVG et planches A3 au 1:100

En local : `python3 -m http.server`, puis http://localhost:8000

Contour mesuré sur le cadastre, à 20-50 cm près. Cloisons et hauteurs estimées d'après des photos.
