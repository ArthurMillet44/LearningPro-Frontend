---
title: Justification des choix techniques
---
# Justification des choix techniques

## Stack Frontend

### React 19

React est le framework UI le plus répandu en production. Son architecture basée sur des composants réutilisables s'adapte bien à une première version d'un site vouée à évoluer comme LearningPro. Son écosystème large limite aussi le risque de se retrouver avec des dépendances abandonnées sur la durée du projet.

Alternatives rejetées : Vue.js, Angular. Le rejet de ces deux options n'est pas vraiment d'ordre technique car elles nous auraient probablement permis d'atteindre le même résultat. C'est davantage une question de compétences au sein du groupe, notre manque de maîtrise de ces frameworks aurait probablement impacté la qualité finale du rendu.

### TypeScript 5

TypeScript ajoute un typage statique sur JavaScript. Il détecte les erreurs à la compilation plutôt qu'à l'exécution, améliore l'auto-complétion dans les IDE et facilite la maintenance sur un projet d'équipe. Le typage partagé entre le frontend et le backend rend également les échanges API plus fiables.

### Vite 7

Vite est la référence pour les projets React aujourd'hui. Son serveur de développement démarre très rapidement, ce qui rend le cycle de développement fluide. Aucune alternative n'a vraiment été envisagée car Vite correspondait parfaitement à nos besoins.

### React Router 7

React Router est la solution de routage de référence pour React. Elle couvre largement les besoins de navigation d'un site e-commerce comme LearningPro, ce qui ne justifiait pas d'explorer des alternatives plus complexes.

---

## Stack Backend

### Node.js 22 + Express 5

Node.js permet d'utiliser le même langage côté serveur qu'en frontend, ce qui évite de jongler entre deux stacks. Express 5 a été choisi pour sa légèreté et parce que c'est la solution la plus répandue pour construire une API REST en Node.js.

### TypeScript

Même raison qu'en frontend. Le typage des routes, middlewares et réponses évite les régressions lors des modifications. Les interfaces sont partagées entre frontend et backend pour garantir la cohérence.

### Tokens JWT

JWT a été choisi pour l'authentification car c'est une solution stateless bien documentée. Les tokens d'accès ont une courte durée de vie, complétés par un refresh token en cookie httpOnly pour éviter de redemander la connexion trop souvent et empêcher l'accès directement depuis le javascript.

### MySQL 8

Les données du projet sont relationnelles : utilisateurs, formations Moodle, transactions Stripe, animations. MySQL correspond bien à ce modèle de données.

Le choix a aussi été contraint par Clever Cloud : MySQL est l'add-on base de données disponible sans surcoût sur leur offre, ce qui a fortement orienté la décision.

---

## Infrastructure et hébergement

### Clever Cloud

Clever Cloud est un PaaS français. Il déploie automatiquement depuis un push Git, s'intègre avec GitLab CI/CD, et héberge nativement Node.js et MySQL. L'hébergement en France simplifie la conformité RGPD pour les données des apprenants.

Un argument décisif dans le choix de Clever Cloud est qu'il dispose d'une documentation officielle pour déployer Moodle sur leur infrastructure. Moodle représentait le plus grand inconnu technique du projet, avoir un guide de déploiement fourni par l'hébergeur a beaucoup pesé dans la décision.

Clever Cloud couvrant nos besoins gratuitement dès le départ, nous n'avons donc pas eu à chercher d'autres solutions en détail. OVH Cloud ou Docker auraient pu être des pistes, mais elles n'ont pas été explorées.

### GitLab CI/CD

On utilisait déjà GitLab pour le versioning, utiliser sa CI intégrée était la suite logique. Ajouter un outil externe (Jenkins...) n'aurait fait qu'alourdir la stack pour des besoins finalement simples : lint, build, tests et déploiement sur Clever Cloud.

---

## Intégrations tierces

### Moodle (LMS)

Moodle est un choix imposé par le client, il n'y a pas de justification technique à apporter de notre côté.

### Stripe

Stripe est une des références du paiement en ligne pour les projets web. L'équipe connaissait déjà son API, ce qui a naturellement orienté le choix. Son mode test complet sans frais correspondait aussi aux contraintes du projet.