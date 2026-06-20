# LearningPro - Plateforme de formation digitalisée

## Contexte

LearningPro est un organisme de formation spécialisé dans la digitalisation de la formation et l'ingénierie pédagogique. Ce dépôt contient le frontend du site web, conçu pour présenter des offres de formations et d'animations.

## Stack technique

- React 19
- TypeScript 5
- Vite 7
- React Router 7

## Démarrage rapide

```bash
git clone <url-du-depot>
cd learningpro
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:5173`.

Copier [`.env.example`](./.env.example) en `.env` et renseigner les valeurs :

```bash
cp .env.example .env
```

## Documentation

La documentation est centralisée dans le dossier `docs/`.

La liste des composants React réutilisables et leur référence props se trouvent dans [`src/components/common/README.md`](./src/components/common/README.md).

Voir aussi [`CHANGELOG.md`](./CHANGELOG.md) pour l'historique des versions et [`CONTRIBUTING.md`](./CONTRIBUTING.md) pour les conventions de contribution.

Des documentations externes sont disponibles dans les wiki des différents projets :

- [Frontend LearningPro](https://gitlab.com/learningpro1/learningpro/-/wikis/home)
- [Backend Api LearningPro](https://gitlab.com/learningpro1/api/-/wikis/home)
- [Moodle](https://gitlab.com/learningpro1/moodle/-/wikis/home)

## Déploiement

Toutes les étapes pour mettre en production l'ensemble de la stack (frontend, backend, base de données et Moodle) : [Déploiement complet du projet](https://gitlab.com/learningpro1/learningpro/-/wikis/D%C3%A9ploiement-complet-du-projet)

## Mesures de performance

Scores Lighthouse, Core Web Vitals et temps de déploiement CI/CD mesurés sur la solution livrée : [Mesures de performances](https://gitlab.com/learningpro1/learningpro/-/wikis/Mesures-de-performances)

## Périmètre du projet

Fonctionnalités prévues au MVP, état de livraison et justification des éléments non réalisés : [Périmètre du projet](https://gitlab.com/learningpro1/learningpro/-/wikis/P%C3%A9rim%C3%A8tre-du-projet)

## Justification des choix techniques

Motivations derrière les technologies retenues pour le frontend, le backend, l'hébergement et les intégrations tierces : [Justification des choix techniques](https://gitlab.com/learningpro1/learningpro/-/wikis/Justification-des-choix-techniques)

## Projet

- Commanditaire : Latifa Lhami
- Responsable projet : Christophe Herrou
- Équipe : Étudiants Sup de Vinci
- Mise en production prévue : juin 2026
