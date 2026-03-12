# Centre Mohlga

Résidence artistique côtière face à la Méditerranée, près d'Oran, Algérie. Un lieu de création contemporaine, de transmission intergénérationnelle et de dialogue interculturel.

Site web immersif avec scène 3D interactive, timeline de développement en 4 phases, galerie de concept art et page investisseurs.

## Stack technique

- **React 18** + **Vite 5**
- **Three.js** via React Three Fiber + Drei
- **Zustand** pour la gestion d'état
- CSS vanilla avec custom properties
- Scène 3D procédurale (terrain, bâtiments, végétation, mer animée)

## Fonctionnalités

- Scène 3D architecturale avec terrain côtier, mer animée, 22 bâtiments et végétation
- Navigation orbitale (souris/touch)
- Toggle Vue Réaliste / Vue Conceptuelle
- Filtres par phase de développement (Phase 1 à 4)
- Bâtiments cliquables avec panneau d'information détaillé
- Page investisseurs avec galerie de concept art
- Sections : Hero, Vision, Phases, Explorer 3D, Investisseurs, Impact, Localisation, Contact
- Responsive (mobile/tablette/desktop)

## Développement local

```bash
npm install
npm run dev
```

Le serveur démarre sur `http://localhost:5173`.

## Build & Déploiement

```bash
npm run build
```

Déployé sur Vercel. Framework: Vite, build command: `npm run build`, output: `dist`.
