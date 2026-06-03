# CHANGELOG

## [0.0.23] - 2026-06-03 - Documentation fin de projet (LPRO-135)

**Branche :** `feature/documentation-fin-projet/LPRO-135`

### Added

- Ajout de la section cookies dans la politique de confidentialité

---

## [0.0.22] - 2026-06-03 - Boutique et animations (LPRO-134)

**Branche :** `feature/ajout-animations-front/LPRO-134`

### Added

- Page Boutique remplaçant la page Formations, avec filtres en pills (Tout, Formations, Animations) et barre de recherche + tri sticky
- Page de détail des animations : hero avec carte d'achat, programme en puces, méthode pédagogique, public visé, informations pratiques (durée, modalité, CPF, effectif, sessions, référence)
- Backoffice admin (`/backoffice`) avec tableau CRUD des animations, modale de création/édition, confirmation de suppression
- Lien "Backoffice" visible dans la navbar uniquement pour les admins, route protégée par `AdminRoute`
- Composants communs pour les pages de détail
- API, hooks et types pour les animations (`useAnimations`, `useAdminAnimations`, `useRole`)

### Changed

- Route `/formations` redirige désormais vers `/boutique`
- `FormationDetail` refactorisé pour utiliser les nouveaux composants communs
- `PurchaseCard` : label d'action configurable et prix accepté en `number`

---

## [0.0.21] - 2026-05-31 - Paiement Stripe (LPRO-26)

**Branche :** `feature/stripe-payment-front-end-final/LPRO-26`

### Added

- Intégration Stripe côté frontend sur la page `/checkout`
- Page de succès après paiement (`/checkout/success`) avec récapitulatif de commande
- Page d'annulation (`/checkout/cancel`) avec retour au panier

---

## [0.0.20] - 2026-05-30 - Historique d'achat (LPRO-138)

**Branche :** `feature/ajout-historique-achat/LPRO-138`

### Added

- Onglet "Mes achats" dans la page profil affichant les transactions de l'utilisateur
- Appel API `GET /api/transactions/user/:id` avec hook `useTransactions`
- Composant `PurchaseHistory` : liste des achats avec titre, date et prix

---

## [0.0.19] - 2026-05-29 - Wording page d'accueil (LPRO-130)

**Branche :** `chore/home-page-wording/LPRO-130`

### Changed

- Révision des textes et des espacements de la page d'accueil sur mobile

---

## [0.0.18] - 2026-05-29 - Gestion du profil utilisateur (LPRO-33)

**Branche :** `feature/user-profile-self-management-front-end/LPRO-33`

### Added

- Page profil avec modification des informations personnelles (prénom, nom, téléphone, adresse)
- Changement de mot de passe avec reconnexion automatique après modification
- Suppression de compte avec confirmation textuelle et déconnexion immédiate

---

## [0.0.17] - 2026-04-22 - Refonte graphique maquettes

**Branche :** `feature/refonte-graphique-maquettes`

### Changed

- Refonte visuelle globale alignée sur les maquettes validées : typographie, espacements, couleurs, composants

### Fixed

- Variable inutilisée dans le composant `Alert` provoquant un avertissement à la compilation

---

## [0.0.16] - 2026-04-21 - Rework variables API backend

**Branche :** `feature/api-backend/rework`

### Changed

- Centralisation de l'URL de base de l'API via la variable `API_BASE_URL` dans `.env`
- Suppression des URLs codées en dur dans les fichiers d'API

---

## [0.0.15] - 2026-04-13 - Récupération de mot de passe (LRPO-29)

**Branche :** `feature/password-recovery/LRPO-29`

### Added

- Page mot de passe oublié avec envoi d'email de réinitialisation
- Page de réinitialisation de mot de passe via lien sécurisé

### Fixed

- Correction de la page d'envoi d'email (mise en page)

---

## [0.0.14] - 2026-04-06 - Page panier (LPRO-98)

**Branche :** `feature/ajout-page-panier-frontend/LPRO-98`

### Added

- Page panier listant les formations sélectionnées avec prix et suppression individuelle
- Protection de la route `/cart` : redirection vers la connexion si non authentifié
- Renouvellement automatique des tokens d'accès via cookies HttpOnly
- Redirection post-login vers la dernière page visitée

---

## [0.0.13] - 2026-03-31 - Page formations (LPRO-96)

**Branche :** `feature/creation-page-formation/LPRO-96`

### Added

- Page liste des formations avec recherche par titre et tri par prix
- Page de détail d'une formation : objectifs, méthode pédagogique, prérequis, carte d'achat

---

## [0.0.12] - 2026-03-31 - Refonte navbar (LPRO-97)

**Branche :** `feature/refonte-navbar/LPRO-97`

### Added

- Icônes profil et panier dans la navbar desktop
- Modale "Coming Soon" sur les liens vers des sections non encore disponibles

### Changed

- Suppression du bouton "Nous contacter" de la navbar

---

## [0.0.11] - 2026-03-18 - Déconnexion (LPRO-81)

**Branche :** `feature/logout-front/LPRO-81`

### Added

- Logique de déconnexion : appel API, révocation du token et nettoyage du localStorage
- Redirection automatique vers la page d'accueil après déconnexion

---

## [0.0.10] - 2026-03-11 - Page inscription (LPRO-27)

**Branche :** `feature/registration-front-end/LPRO-27`

### Added

- Page création de compte avec validation des champs (format email, force du mot de passe, confirmation)
- Refonte du composant toggle password (masquer/afficher)

---

## [0.0.9] - 2026-03-11 - Refonte graphique globale

**Branche :** `feature/Refonte-graphique-globale`

### Added

- Dark mode sur l'ensemble des pages légales, contact, accueil et authentification
- Composant de fondue au défilement (`AnimatedSection`)
- Navbar responsive avec menu burger sur mobile
- Responsivité et dark mode des boutons

---

## [0.0.8] - 2026-03-01 - Vérification email (LRPO-30)

**Branche :** `feature/email-verification/LRPO-30`

### Added

- Page d'attente de vérification email avec bouton de renvoi
- Page de confirmation après clic sur le lien de vérification

---

## [0.0.7] - 2026-02-03 - Page connexion (LPRO-28)

**Branche :** `feature/user-login/LPRO-28`

### Added

- Page connexion avec validation des champs et gestion des erreurs API
- Stockage du token et des données utilisateur après connexion réussie

---

## [0.0.6] - 2026-02-03 - Page politique de confidentialité (LPR-40)

**Branche :** `feature/politique-confidentialite/LPR-40`

### Added

- Page politique de confidentialité conforme au RGPD

---

## [0.0.5] - 2026-02-01 - Page mentions légales (LPRO-18)

**Branche :** `feature/mentions-legales/LPRO-18`

### Added

- Page mentions légales avec informations légales de l'éditeur

---

## [0.0.4] - 2026-02-01 - Page CGU (LRPO-20)

**Branche :** `feature/cgu-page/LRPO-20`

### Added

- Page Conditions Générales d'Utilisation

---

## [0.0.3] - 2026-02-01 - Page CGV (LRPO-19)

**Branche :** `feature/cgv-page/LRPO-19`

### Added

- Page Conditions Générales de Vente

---

## [0.0.2] - 2026-01-31 - Page contact (LRPO-16)

**Branche :** `feature/contact-page/LRPO-16`

### Added

- Page contact avec formulaire (nom, email, message) et validation côté client
- Envoi du formulaire vers l'API avec retour visuel de succès ou d'erreur

---

## [0.0.1] - 2026-01-22 - Setup initial du projet (LPRO-61)

**Branche :** `chore/archi-arborescence/LPRO-61`

### Added

- Mise en place de l'arborescence du projet (`src/api`, `components`, `hooks`, `pages`, `services`, `types`, `utils`)
- Configuration React 19, TypeScript, Vite, React Router
- Git hooks et documentation de base
