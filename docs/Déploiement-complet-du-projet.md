---
title: Déploiement complet du projet
---
# Guide de déploiement complet - LearningPro

Ce guide orchestre le déploiement dans le bon ordre. Chaque étape fournit des informations nécessaires aux étapes suivantes.

---

## Étape 1 - Déployer Moodle

Commencer par Moodle car son URL et son token API seront nécessaires pour configurer le backend.

→ [Hébergement Moodle sur Clever Cloud](https://gitlab.com/learningpro1/moodle/-/wikis/H%C3%A9bergement-Moodle-CleverCloud)

---

## Étape 2 - Déployer le backend

Le backend a besoin de l'URL Moodle pour être configuré. L'URL du backend sera nécessaire pour le frontend.

→ [Guide déploiement Backend](https://gitlab.com/learningpro1/api/-/wikis/Guide-D%C3%A9ploiement-Backend-)

À l'issue de cette étape, noter :

- L'URL du backend (`API_BASE_URL` pour le frontend)

---

## Étape 3 - Déployer le frontend

Le frontend a besoin de l'URL du backend pour être buildé.

→ [Guide déploiement Frontend](https://gitlab.com/learningpro1/learningpro/-/wikis/Guide-d%C3%A9ploiement-frontend-CleverCloud)

Le backend a lui aussi besoin de l'url du frontend pour les CORS policy.

---

## Étape 4 - Configurer les pipelines CI/CD GitLab

Une fois les trois applications déployées et leurs URLs connues, configurer les variables CI/CD dans chaque projet GitLab (**Settings → CI/CD → Variables**).

### Frontend (`learningpro`)

| Variable | Description |
|----------|-------------|
| `CLEVER_TOKEN` | Token d'authentification Clever Cloud |
| `CLEVER_SECRET` | Secret associé au token |
| `CLEVER_ORG_ID` | ID de l'organisation Clever Cloud |
| `CLEVER_APP_ID` | ID de l'application **frontend** sur Clever Cloud |
| `API_BASE_URL` | URL de production du backend |

### Backend (`api`)

| Variable | Description |
|----------|-------------|
| `CLEVER_TOKEN` | Token d'authentification Clever Cloud |
| `CLEVER_SECRET` | Secret associé au token |
| `CLEVER_ORG_ID` | ID de l'organisation Clever Cloud |
| `CLEVER_APP_ID` | ID de l'application **backend** sur Clever Cloud |

---

## Étape 5 - Configurer Moodle pour l'intégration complète

Ces configurations sont nécessaires pour que le paiement, la synchronisation des cours et le SSO fonctionnent. Elles requièrent que le backend soit déployé et accessible.

| Configuration | Utilité | Guide |
|---------------|---------|-------|
| API Moodle | Permet au backend d'appeler Moodle (création utilisateurs, inscriptions) | [Configuration API Moodle](https://gitlab.com/learningpro1/moodle/-/wikis/Configuration-API-Moodle) |
| Webhook synchronisation | Notifie le backend en temps réel lors de la création/modification/suppression d'un cours | [Configuration Webhook synchro](https://gitlab.com/learningpro1/moodle/-/wikis/Configuration-Webhook-synchro) |
| Service OAuth2 | Permet le SSO entre le site et Moodle | [Configuration service OAuth2 Moodle](https://gitlab.com/learningpro1/moodle/-/wikis/Configuration-service-OAuth2-Moodle) |
| Serveur SMTP | Envoi des emails depuis Moodle | [Configuration serveur SMTP Moodle](https://gitlab.com/learningpro1/moodle/-/wikis/Configuration-Serveur-SMTP-Moodle) |

---

## Étape 6 - Configurer Stripe

> Guide à venir.

---

## Étape 7 - Vérification finale des variables d'environnement

Certaines variables ne peuvent être renseignées qu'une fois toutes les étapes précédentes terminées. Vérifier que les valeurs suivantes sont bien valorisées sur chaque application Clever Cloud.

### Backend

| Variable | Disponible après |
|----------|------------------|
| `MOODLE_URL` | Étape 1 - déploiement Moodle |
| `FRONTEND_URL` | Étape 3 - déploiement frontend |
| `MOODLE_TOKEN` | Étape 5 - configuration API Moodle |
| `MOODLE_WEBHOOK_SECRET` | Étape 5 - configuration Webhook |
| `OAUTH_CLIENT_ID` | Étape 5 - configuration Oauth2 |
| `OAUTH_CLIENT_SECRET` | Étape 5 - configuration Oauth2 |
| `STRIPE_SECRET_KEY` | Étape 6 - configuration Stripe |
| `STRIPE_WEBHOOK_SECRET` | Étape 6 - configuration Stripe |

### Frontend

| Variable | Disponible après |
|----------|------------------|
| `API_BASE_URL` | Étape 2 - déploiement backend |

