---
title: Périmètre du projet
---
# Périmètre du projet

Ce document fait un parallèle entre les fonctionnalités livrées et celles attendues au départ.

## Site web

### Contenu pages

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Page d'accueil | Livré |  |
| Boutique (formations + animations) | Livré |  |
| Formations | Livré | Via la boutique, avec page de détail |
| Services | Non livré | Contenu métier non finalisé côté client avant la fin du projet |
| Produits digitaux | Non livré | Idem: reporté à une prochaine itération |
| Blog | Non livré | Déprioritisé au profit des fonctionnalités importantes |
| Page contact (formulaire) | Livré |  |
| Pages légales (CGV, CGU, mentions légales, politique de confidentialité) | Livré |  |

### Back-office

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Dashboard | Non livré | Déprioritisé |
| Gestion des paiements (Stripe) | Partiellement livré | Intégration Stripe fonctionnelle ; pas d'interface admin de suivi en dehors de Stripe |
| Système de facturation / comptabilité | Non livré | Hors périmètre de la première livraison |
| Gestion des données utilisateur (admin) | Non livré | Gérable directement en base de données |
| Configuration boutique, formations et animations | Livré | Disponible sur la page backoffice du compte admin |
| Configuration boutique, services et produits digitaux | Non livré |  |
| Suivi et statistiques des ventes | Non livré | Dépend de Google Analytics |
| Système d'édition et de publication d'articles (blog) | Non livré | Dépend du blog, non livré |

### Front-office

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Gestion du compte utilisateur (données, mot de passe) | Livré |  |
| Gestion du paiement (moyen de paiement sauvegardé) | Non livré | Non prioritaire pour la première livraison |
| Gestion des cours achetés | Livré | Historique des achats dans la page profil |
| Accès vers Moodle (SSO) | Livré | Via OAuth 2.0 connexion depuis le site |

### Fonctionnalités

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Paiement en ligne | Livré | Stripe |
| Recherche / filtres pour le catalogue | Livré | Recherche par titre, tri par prix, filtres par catégorie |
| Newsletter (inscription / désinscription) | Non livré |  |
| Partage des articles blog sur les réseaux sociaux | Non livré | Dépend du blog, non livré |
| Automatisation création compte et accès aux cours (Moodle) | Livré | Création du compte Moodle et inscription au cours déclenchées automatiquement après paiement Stripe |

### Intégrations

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Google Analytics | Non livré |  |
| Système d'analyse SEO | Non livré |  |

### Transversal

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Optimisation SEO | Partiellement livré |  |
| RGPD compliancy | Livré | Politique de confidentialité, anonymisation du compte à la suppression, cookies documentés... |
| Qualiopi compliancy | Livré | Informations réglementaires présentes sur les pages de détail |
| UI/UX Design review | Livré | Refonte graphique réalisée en accord avec les maquettes validées |

---

## Moodle

| Fonctionnalité | Statut | Note |
|----------------|--------|------|
| Personnalisation de l'identité visuelle | Non livré |  |
| Configuration des champs supplémentaires des cours | Livré | Synchronisés via webhook entre Moodle et la base de données du site |
| Mise en place de l'infrastructure d'hébergement | Livré | Instance Moodle hébergée et opérationnelle sur CleverCloud |

