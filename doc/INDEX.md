# 📚 Documentation LearningPro – Index complet

**Point d'entrée unique de la documentation projet**

Bienvenue ! Ce fichier vous guide vers tous les documents selon **votre rôle**.

---

## 🎯 Par Rôle (Démarrage rapide)

### 👨‍💻 Développeur Web Frontend
1. **Démarrage** → [`guides/dev-setup.md`](guides/dev-setup.md)
2. **Architecture** → [`technical/architecture.md`](technical/architecture.md)
3. **Conventions React/TypeScript** → [`technical/frontend.md`](technical/frontend.md)
4. **Composants réutilisables** → [`technical/components.md`](technical/components.md)
5. **Workflow Git** → [`guides/dev-workflow.md`](guides/dev-workflow.md)
6. **Page de Contact** → [`guides/contact-page-guide.md`](api/contact-page-guide.md)
7. **Page CGV** → [`features/cgv-page.md`](features/cgv-page.md)
8. **Backend Contact** → [`guides/backend-contact-guide.md`](api/backend-contact-guide.md)
9. **API REST** → [`api/rest-api.md`](api/rest-api.md)
10. **Sécurité** → [`technical/security.md`](technical/security.md)

### 🎨 Graphiste / Designer
1. **Charte graphique** → [`design/branding.md`](design/branding.md)
2. **Composants UI** → [`design/components.md`](design/components.md)
3. **Maquettes & Wireframes** → [`design/wireframes.md`](design/wireframes.md)
4. **Processus design** → [`guides/designer-workflow.md`](guides/designer-workflow.md)

### 👔 Responsable Projet / PM
1. **Vision du projet** → [`project/vision.md`](project/vision.md)
2. **Cahier des charges** → [`project/cahier-des-charges.md`](project/cahier-des-charges.md)
3. **Timeline & Planning** → [`project/timeline.md`](project/timeline.md)
4. **Guide responsable** → [`guides/pm-guide.md`](guides/pm-guide.md)

### 🧪 QA / Testeur
1. **Checklist QA** → [`guides/qa-checklist.md`](guides/qa-checklist.md)
2. **Architecture** → [`technical/architecture.md`](technical/architecture.md)
3. **API & Endpoints** → [`api/rest-api.md`](api/rest-api.md)
4. **Critères d'acceptation** → [`guides/qa-checklist.md`](guides/qa-checklist.md)

---

## 📖 Par Sujet

### 🏗️ Architecture & Système
- [`technical/architecture.md`](technical/architecture.md) – Vue d'ensemble système, flux de données, services
- [`technical/backend.md`](technical/backend.md) – APIs, Moodle LMS, services backend
- [`technical/database.md`](technical/database.md) – Schéma BD, relations, migrations
- [`technical/deployment.md`](technical/deployment.md) – Hébergement OVH, CI/CD, production

### 💻 Frontend & Code
- [`technical/frontend.md`](technical/frontend.md) – React 19, TypeScript, structure, conventions
- [`design/branding.md`](design/branding.md) – Charte graphique, couleurs (#37ACD4, #FDCB58, #F78CA0)
- [`design/components.md`](design/components.md) – Composants réutilisables (Button, Card, etc.)

### 🔌 Intégrations & APIs
- [`technical/integrations.md`](technical/integrations.md) – Stripe, Dolibarr, Moodle, xAPI, Google Analytics
- [`api/rest-api.md`](api/rest-api.md) – Endpoints REST, méthodes, paramètres
- [`api/moodle-integration.md`](api/moodle-integration.md) – Intégration LMS Moodle
- [`api/webhooks.md`](api/webhooks.md) – Webhooks Stripe, événements système

### 🔒 Sécurité & Conformité
- [`technical/security.md`](technical/security.md) – RGPD, authentification JWT, chiffrement AES-256
- [`project/cahier-des-charges.md`](project/cahier-des-charges.md) → Section "Protection des données"

### 📋 Processus & Workflows
- [`guides/dev-setup.md`](guides/dev-setup.md) – Installation environnement dev
- [`guides/dev-workflow.md`](guides/dev-workflow.md) – Branches Git, commits, PR
- [`guides/designer-workflow.md`](guides/designer-workflow.md) – Processus design, validation, handoff
- [`guides/pm-guide.md`](guides/pm-guide.md) – Réunions, suivi, risques
- [`guides/qa-checklist.md`](guides/qa-checklist.md) – Points de test, cas critiques

### ❓ FAQ & Troubleshooting
- [`faq/setup-issues.md`](faq/setup-issues.md) – Erreurs d'installation courantes
- [`faq/common-questions.md`](faq/common-questions.md) – Questions récurrentes
- [`faq/troubleshooting.md`](faq/troubleshooting.md) – Dépannage, build issues

---

## 📂 Structure Complète de la Documentation

```
doc/
│
├── INDEX.md                              ← Vous êtes ici 🎯
├── cahier-des-charges.md                (1791 lignes - SOURCE DE VÉRITÉ)
├── technical/
│   ├── architecture.md                  (Vue d'ensemble système)
│   ├── frontend.md                      (React 19, TypeScript, structure)
│
├── design/
│   ├── branding.md                      (Charte : #37ACD4, #FDCB58, #F78CA0)
│   ├── components.md                    (Composants réutilisables)
│
├── guides/
│   ├── dev-setup.md                     (npm install, .env, dev server)
│   ├── dev-workflow.md                  (Git, commits, conventions)
│
└── api/
    ├── backend-contact-guide.md         (Backend pour page de contact)
    └── contact-page-guide.md            (Frontend page de contact)
```

---

## 🔑 Documents Clés à Connaître

### 🏆 SOURCE DE VÉRITÉ UNIQUE
→ **[`project/cahier-des-charges.md`](project/cahier-des-charges.md)**
- **1791 lignes exhaustives**
- Spécifications complètes (ne pas dupliquer ailleurs)
- À référencer, pas à recopier

### 🤖 Directives Agents
→ **[`.github/PERSONA.md`](.github/PERSONA.md)** (External)
- Règles absolues pour agents IA
- 6 règles non-négociables
- 15+ exemples ✅/❌ avec raisons de rejet
- **À lire AVANT chaque demande d'agent**

### 📋 Instructions Copilot
→ **[`.github/copilot-instructions.md`](.github/copilot-instructions.md)** (External)
- Contexte projet
- Conventions de code
- Anti-patterns à éviter
---

## 🚀 Commandes Essentielles

```bash
# Installation
npm install
cp .env.example .env

# Développement
npm run dev           # Démarrer serveur dev (http://localhost:5173)
npm run lint          # Vérifier linting + TypeScript

# Production
npm run build         # Build pour production
npm run preview       # Prévisualiser build

# Documentation
# Consulter doc/guides/dev-setup.md pour détails
```

---

## ✅ Checklist Première Visite

- [ ] Lire `.github/PERSONA.md` (5 min)
- [ ] Consulter section **Par Rôle** ci-dessus
- [ ] Lancer `npm run dev` et vérifier sans erreur
- [ ] Vérifier `npm run lint` passe
- [ ] Avoir `.env.example` comme référence

---

## 💡 Conseils d'Utilisation

### Ajouter de la documentation ?
- ✅ Respecter la structure `doc/`
- ✅ Référencer cahier-des-charges.md, ne pas dupliquer
- ✅ Utiliser ce INDEX.md pour naviguer
- ✅ Garder docs **synthétiques** (pas > 500 lignes par doc)

**Bon développement !** 💙

---

**Version** : 1.0  
**Mis à jour** : 26 janvier 2026  
