# 📚 Documentation LearningPro – Index complet

**Point d'entrée unique de la documentation projet**

Bienvenue ! Ce fichier vous guide vers tous les documents selon **votre rôle**.

---

## 🎯 Par Rôle (Démarrage rapide)

### 👨‍💻 Développeur Web Frontend
1. **Démarrage** → [`guides/dev-setup.md`](guides/dev-setup.md)
2. **Architecture** → [`technical/architecture.md`](technical/architecture.md)
3. **Conventions React/TypeScript** → [`technical/frontend.md`](technical/frontend.md)
4. **Composants réutilisables** → [`design/components.md`](design/components.md)
5. **Workflow Git** → [`guides/dev-workflow.md`](guides/dev-workflow.md)
6. **Sécurité** → [`technical/architecture.md`](technical/architecture.md)

### 🎨 Graphiste / Designer
1. **Charte graphique** → [`design/branding.md`](design/branding.md)
2. **Composants UI** → [`design/components.md`](design/components.md)

### 👔 Responsable Projet / PM
1. **Cahier des charges** → [`cahier-des-charges.md`](cahier-des-charges.md)

### 🧪 QA / Testeur
1. **Architecture** → [`technical/architecture.md`](technical/architecture.md)
2. **Tests API** → [`guides/test-resend-email.md`](guides/test-resend-email.md)

---

## 📖 Par Sujet

### 🏗️ Architecture & Système
- [`technical/architecture.md`](technical/architecture.md) – Vue d'ensemble système, flux de données, services
- [`technical/api-structure.md`](technical/api-structure.md) – Structure des appels API

### 💻 Frontend & Code
- [`technical/frontend.md`](technical/frontend.md) – React 19, TypeScript, structure, conventions
- [`design/branding.md`](design/branding.md) – Charte graphique, couleurs (#37ACD4, #FDCB58, #F78CA0)
- [`design/components.md`](design/components.md) – Composants réutilisables (Button, Card, etc.)

### 🔌 Intégrations & APIs
- [`api/backend-contact-guide.md`](api/backend-contact-guide.md) – Intégration backend formulaire de contact
- [`api/contact-page-guide.md`](api/contact-page-guide.md) – Page de contact
- [`api/email-verification-guide.md`](api/email-verification-guide.md) – Vérification d'email
- [`api/email-resend-verification-implementation.md`](api/email-resend-verification-implementation.md) – Implémentation renvoi email

### 📋 Processus & Workflows
- [`guides/dev-setup.md`](guides/dev-setup.md) – Installation environnement dev
- [`guides/dev-workflow.md`](guides/dev-workflow.md) – Branches Git, commits, PR
- [`guides/test-resend-email.md`](guides/test-resend-email.md) – Tests API email
- [`features/contact-page.md`](features/contact-page.md) – Guide page de contact
- [`features/cgv-page.md`](features/cgv-page.md) – Guide page CGV

---

## 📂 Structure Complète de la Documentation

```
doc/
│
├── INDEX.md                              ← Vous êtes ici 🎯
├── README.md                             (Bienvenue)
├── cahier-des-charges.md                (SOURCE DE VÉRITÉ - 1791 lignes)
│
├── technical/
│   ├── architecture.md                  (Vue d'ensemble système)
│   ├── frontend.md                      (React 19, TypeScript, structure)
│   └── api-structure.md                 (Structure des appels API)
│
├── design/
│   ├── branding.md                      (Charte : #37ACD4, #FDCB58, #F78CA0)
│   └── components.md                    (Composants réutilisables)
│
├── guides/
│   ├── dev-setup.md                     (npm install, .env, dev server)
│   ├── dev-workflow.md                  (Git, commits, conventions)
│   └── test-resend-email.md             (Tests API email)
│
├── api/
│   ├── backend-contact-guide.md         (Backend formulaire contact)
│   ├── contact-page-guide.md            (Frontend page contact)
│   ├── email-verification-guide.md      (Vérification d'email)
│   └── email-resend-verification-implementation.md
│
└── features/
    ├── contact-page.md                  (Guide complet page contact)
    └── cgv-page.md                      (Guide complet page CGV)
```

---

## 🔑 Documents Clés à Connaître

### 🏆 SOURCE DE VÉRITÉ UNIQUE
→ **[`cahier-des-charges.md`](cahier-des-charges.md)**
- **1791 lignes exhaustives**
- Spécifications complètes (ne pas dupliquer ailleurs)
- À référencer, pas à recopier

### 🤖 Directives Agents
→ **[`.github/PERSONA.md`](../.github/PERSONA.md)** (External)
- Règles absolues pour agents IA
- 6 règles non-négociables
- 15+ exemples ✅/❌ avec raisons de rejet
- **À lire AVANT chaque demande d'agent**

### 📋 Instructions Copilot
→ **[`.github/copilot-instructions.md`](../.github/copilot-instructions.md)** (External)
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
**Mis à jour** : 17 février 2026
