# 📱 iFruit Web

*Rockstar n'a pas encore sorti d'app compagnon pour GTA 6 ? On s'en occupe.*

Une SPA qui recrée l'interface du téléphone **iFruit** de GTA 6 avec des apps
100% fonctionnelles, générées procéduralement. Chaque session est unique.

## 🎮 Apps

| App | Parodie | Fonctionnalité clé |
|-----|---------|-------------------|
| **Snapmatic** | Instagram / TikTok | Feed infini, stories 24h, waypoints sur carte |
| **WhatUp** | WhatsApp | Chat temps réel simulé, pins de localisation, typing indicator |
| **RydeMe** | Uber | Carte interactive, calcul de trajet/prix, animation véhicule |
| **Waink** | Lifestyle feed | Feed vertical swipe, commentaires en direct |
| **Contacts** | Téléphone | Appels animés, mini-map temps réel |
| **News** | Info locale | Actualités de Leonida générées procéduralement |

## 🛠 Stack

- [Next.js 15](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion) — transitions & micro-interactions
- [Zustand](https://github.com/pmndrs/zustand) — state global cross-app
- [Leaflet](https://leafletjs.com) — carte de Leonida
- [Howler.js](https://howlerjs.com) — sons & notifications

## ✨ Features

- Frame téléphone fixe (ratio 9:19.5) avec home screen, dock, notifications
- Navigation par apps avec transitions fluides (open / close / switch)
- **Cross-app state** : un pin WhatUp → carte → RydeMe. Un post Snapmatic → waypoint
- Génération procédurale de contenu (seeded random) — chaque session est unique
- Swipe gestures, long-press, haptics simulés
- 100% frontend, persistance en `localStorage`
