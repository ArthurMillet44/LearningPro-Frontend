---
title: Guide administrateur
---
# Guide administrateur

Dans ce document, vous allez retrouver toutes les informations nécessaires à l'administration quotidienne du site d'un point de vue technique.

Lien du site LearningPro : https://app-efd7814f-712b-44e3-a1b5-3a8444b02450.cleverapps.io/

Lien de Moodle : https://app-fb0cb478-2d9b-47b3-b009-78034e38f968.cleverapps.io/

## Présentation des documentations techniques

Les documentations techniques utiles à l'administrateur sont toutes présentes dans les différents wiki des projets peuplant le groupe LearningPro.

![PresentationDocumentationsTechniques.mp4](uploads/e52fc3002d6c004afa0f981362cbb366/PresentationDocumentationsTechniques.mp4)

## Présentation Clever Cloud

L'objectif de cette section est de présenter les différentes instances hébergées sur Clever Cloud ainsi que leur objectif de sorte à pouvoir administrer au moins le minimum sans compétences techniques particulières

![PresentationCleverCloud.mp4](uploads/a198df308930dcc20c1ac0ad77f54d20/PresentationCleverCloud.mp4)

## Configurer serveur SMTP

Avant toute chose, pour que l'envoi de mail de Moodle fonctionne correctement il va falloir configurer le serveur SMTP. Pour cela, il faut suivre la documentation suivante : https://gitlab.com/learningpro1/moodle/-/wikis/Configuration-Serveur-SMTP-Moodle

## Attribuer le rôle admin

Pour des raisons de sécurité, il n'existe pas d'interface dans l'application pour créer un admin. L'attribution se fait directement en base de données.

![AjouterUnAdminLearningPro.mp4](uploads/457db2904ba470902485a65c7f55ac0c/AjouterUnAdminLearningPro.mp4)

Il est également possible de le faire en ligne de commande en suivant les instructions ci-dessous.

Se connecter à la base de données MySQL CleverCloud et exécuter :

```sql
UPDATE users SET role = 'Admin' WHERE email = 'adresse@example.com';
```

Pour vérifier :

```sql
SELECT user_id, email, role FROM users WHERE email = 'adresse@example.com';
```

Pour rétrograder en utilisateur standard :

```sql
UPDATE users SET role = 'User' WHERE email = 'adresse@example.com';
```

## Gestion des formations Moodle

L'objectif est de présenter comment gérer les formations et surtout en ajouter une car l'ajout d'une formation passe uniquement par Moodle et non par le backoffice comme les animations.

![PresentationFormationsMoodle.mp4](uploads/42986591e351f9ffc701a99c98b0731e/PresentationFormationsMoodle.mp4)

## Setup environnement Stripe de production

### 1. Activation du compte Stripe de Production

Pour pouvoir accepter des paiements réels, vous devez activer votre compte Stripe :

1. Connectez-vous sur le [Tableau de bord Stripe](https://dashboard.stripe.com/).
2. En haut de la page, cliquez sur **Activer votre compte** (ou accédez à la section Paramètres \> Détails du compte).
3. Remplissez les informations obligatoires exigées par Stripe (KYC) :
   * Informations de l'entreprise (Siret, adresse, catégorie).
   * Identité du représentant légal.
   * Coordonnées bancaires (IBAN pour les virements des fonds collectés).
4. Soumettez le dossier. Une fois validé par Stripe, vous pourrez utiliser le **Mode Production** (Live Mode).

---

### 2. Récupération des Clés d'API Live

Une fois le compte activé, vous devez récupérer les clés d'API de production pour votre serveur :

1. Sur le tableau de bord Stripe, assurez-vous que le sélecteur **Mode test** (Test mode) en haut à droite est **désactivé** (mode production).
2. Allez dans **Développeurs** \> **Clés API** (Developers \> API Keys).
3. Copiez la **Clé secrète** (Secret key, commençant par `sk_live_...`).

   > [!warning]
   >
   > Ne divulguez jamais cette clé secrète. Elle ne doit être stockée que de façon sécurisée dans vos variables d'environnement de production.
4. Notez la **Clé publiable** (Publishable key, commençant par `pk_live_...`). Bien que le site utilise principalement des redirections Stripe Checkout générées côté serveur (ne nécessitant pas la clé publiable côté frontend pour le moment), il est recommandé de la conserver.

---

### 3. Configuration du Webhook en Production

Le webhook est indispensable pour valider automatiquement les achats et déclencher l'inscription de l'utilisateur sur Moodle dès que le paiement est confirmé par Stripe.

1. Allez dans **Développeurs** \> **Webhooks** (Developers \> Webhooks).
2. Cliquez sur **Ajouter un point de terminaison** (Add endpoint).
3. Configurez les paramètres suivants :
   * **URL de destination** : Renseignez l'URL de votre API de production suivie du chemin de votre route de réception, par exemple : `https://api.votre-domaine.fr/api/webhook/stripe`
   * **Version de l'API** : Sélectionnez la version la plus récente (ou celle correspondant à la version du SDK installée dans le projet : `^22.1.1`).
   * **Événements à écouter** : Vous devez impérativement sélectionner les événements suivants sous la catégorie **Checkout** :
     * `checkout.session.completed` : Déclenché lorsqu'une session d'achat est finalisée.
     * `checkout.session.async_payment_succeeded` : Déclenché lorsqu'un paiement asynchrone (ex. virement bancaire différé) réussit.
     * `checkout.session.async_payment_failed` : Déclenché si un paiement asynchrone échoue.
     * `checkout.session.expired` : Déclenché si l'utilisateur abandonne son paiement et que la session expire.
4. Cliquez sur **Ajouter un point de terminaison**.
5. Une fois le webhook créé, repérez la section **Clé secrète de signature** (Signing secret). Cliquez sur **Révéler** pour copier la clé (commençant par `whsec_...`).

---

### 4. Configuration des Variables d'Environnement de Production

Pour que l'application puisse communiquer avec Stripe et valider les signatures des webhooks, vous devez configurer les variables suivantes dans l'environnement de production de votre API Backend (sur Clever Cloud ou autre hébergeur) :

```env
# Clé API Stripe de production
STRIPE_SECRET_KEY=sk_live_votre_cle_secrete_ici

# Secret de signature du Webhook de production
STRIPE_WEBHOOK_SECRET=whsec_votre_secret_de_signature_ici
```

---

### 5. Points de vigilance techniques

* **Corps brut de la requête (Raw Body)** : Le webhook Stripe nécessite l'accès au corps de la requête sous forme brute (`Buffer`) pour calculer et valider la signature cryptographique (`stripe-signature`). Le projet est configuré pour appliquer `express.raw()` sur l'endpoint `/api/webhook/stripe`. Assurez-vous qu'aucun autre middleware global (comme `body-parser` ou `express.json()`) n'intercepte et ne parse cette route au préalable en production.
* **HTTPS obligatoire** : Stripe exige que l'URL de destination de votre webhook de production utilise le protocole sécurisé HTTPS.

## Gestion des transactions

Cette partie explique comment gérer les transactions afin de donner l'accès aux cours payés par un utilisateur même en cas de problème dans la chaîne de traitement.

![GestionDesTransactions.mp4](uploads/7b9729997469ef941b300ac708827646/GestionDesTransactions.mp4)