# 🏗️ Architecture LearningPro

Architecture globale du système (site web + LMS).

## Vue d'ensemble

```
┌─────────────────────────────────────────┐
│      Learning Pro Platform               │
├─────────────────────────────────────────┤
│                                         │
│  Frontend          Backend      LMS     │
│  (React)           (API)        (Moodle)│
│   │                  │             │    │
│   ├─ Pages          ├─ REST API    ├─ Courses
│   ├─ Components     ├─ Services    ├─ Users
│   └─ Hooks          └─ Database    └─ Activities
│
└─────────────────────────────────────────┘
```

## Composants clés

### Frontend (React + TypeScript)
- **Stack** : React 19, Vite 7, React Router 7, TypeScript 5.9
- **Responsabilités** : Interface utilisateur, intégration Moodle, paiements Stripe
- **Pages** : Accueil, Formations, Services, Boutique, Blog, Contact

### Backend (API)
- **CMS** : WordPress ou équivalent
- **Responsabilités** : Gestion contenu, paiements, synchronisation Moodle
- **Langage** : PHP
- **Base de données** : MySQL/PostgreSQL

### Plateforme LMS (Moodle)
- **Rôle** : Gestion complète de la formation
- **Plugins** : 1900+ disponibles
- **Intégrations** : ERP Dolibarr, xAPI, classe virtuelle, IA

## Flux de données principaux

### 1. Consultation d'un cours
```
User → Frontend (Course Page) → REST API → Backend → Database
```

### 2. Inscription à une formation
```
User → Stripe Payment → API Endpoint → Moodle API → User Enrolled
```

### 3. Analytics
```
Frontend → Google Analytics → Dashboard
```

### 4. Synchronisation ERP
```
Backend ← → Dolibarr ERP (Invoices, Users)
```

## Intégrations principales

| Service | Rôle | Détails |
|---------|------|---------|
| **Stripe** | Paiements | Cartes, abonnements |
| **Moodle** | LMS | Cours, utilisateurs, activités |
| **Google Analytics** | Tracking | KPIs, comportement utilisateurs |
| **Dolibarr** | ERP | Facturation, gestion clients |
| **xAPI** | Suivi pédagogique | Standardisation données apprentissage |

## Sécurité

- ✅ HTTPS/TLS obligatoire
- ✅ Authentification JWT (backend)
- ✅ RGPD compliant (Privacy by Design)
- ✅ Chiffrement données sensibles (AES-256)
- ✅ Backups chiffrés quotidiens
- ✅ Hébergement France (OVH)

## Infrastructure

- **Hébergement** : OVH
- **Domaine** : www.learningpro.fr
- **CDN** : Cloudflare (optionnel)
- **Monitoring** : Google Analytics + logs serveur

---

Pour détails complets → `project/cahier-des-charges.md`
