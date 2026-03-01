# 🎓 LearningPro – Plateforme de formation digitalisée

## 🚀 À propos du projet

**LearningPro** est un organisme de formation spécialisé dans la digitalisation de la formation et l'ingénierie pédagogique. Ce projet combine un site web vitrine moderne avec une plateforme LMS Moodle complète pour proposer une expérience d'apprentissage intégrée.

### 📋 Informations clés
- **Fondatrice** : Latifa Lhami
- **Responsable projet** : Christophe Herrou
- **Équipe** : Étudiants Sup de Vinci (web, graphisme)
- **Localisation** : Dreux (28), France
- **Mise en ligne** : Juin 2026
- **Domaine** : www.learningpro.fr

## 🏗️ Architecture du projet

Le projet se compose de **deux piliers majeurs** :

### 1. **Site Web Vitrine**
- React 19 + TypeScript + Vite + React Router
- Pages : Accueil, Formations, Services, Boutique, Blog, Contact
- E-commerce intégré (paiement sécurisé, factures)
- Newsletter, chatbot, intégrations réseaux sociaux
- **Conformité** : RGPD, WCAG 2.1, responsive design

### 2. **Plateforme LMS**
- Moodle (open source, 1900+ plugins disponibles)
- Activités pédagogiques complètes (quizz, forums, travaux en groupe)
- Intégrations : ERP Dolibarr, xAPI/LRS, classe virtuelle
- Gamification, IA, analytics avancées
- Hébergement France, sécurité renforcée

## 📁 Structure du projet

```
LearningPro/
├── .github/
│   ├── copilot-instructions.md     # Instructions pour Copilot
│   ├── git-commit-instructions.md  # Guide des messages de commit
│   └── PERSONA.md                  # personnalité et directives IA
├── doc/
│   ├── INDEX.md                    # Point d'entrée documentation (lire d'abord)
│   ├── guides/                     # Guides pour développeurs, designers, PM, QA
│   ├── features/                   # Guides par fonctionnalité (ex : page contact)
│   ├── technical/                  # Documentation technique (architecture, sécurité, intégrations)
│   ├── project/                    # Cahier des charges, timeline
│   └── design/                     # Charte graphique, composants UI, maquettes
├── src/
│	├── api/                        # Appels HTTP (fetch natif)
│	├── assets/                     # Images, logos, fonts
│	├── components/                 # Composants React réutilisables
│	│   ├── common/                 # Button, Card, Header, Footer, Navbar
│	│   │   └── App/                # Composant App (routage)
│	│   │       └── App.tsx         # Routage principal
│	│   └── pages/                  # Composants page-spécifiques
│	├── hooks/                      # Custom hooks (useCourses, useCart, etc.)
│	├── pages/                      # Pages organisées par sous-dossiers
│	│   ├── contact/                # Page de contact
│	│   ├── home/                   # Page d'accueil (futur)
│	│   └── main.tsx                # Point d'entrée
│	├── services/                   # Logique métier (auth, cart, payment, analytics)
│	├── style/                      # CSS global (index.css)
│	├── types/                      # Interfaces TypeScript
│	└── utils/                      # Utilitaires (formatage, validation, constants)
├── QUICKSTART.md                   # Guide rapide
├── README.md                       # Ce fichier
└── package.json                    # Dépendances et scripts
```

## 🎨 Charte graphique

### Couleurs principales
- 🩵 **Bleu turquoise** (#37ACD4) : couleur dominante, identité de marque
- 💛 **Jaune doux** (#FDCB58) : accents, boutons, survols
- 🩷 **Rose corail** (#F78CA0) : éléments d'accent secondaires
- ⚪ **Blanc** (#FFFFFF) : fond principal
- 🌫️ **Gris clair** (#F5F5F5) : zones neutres

### Style graphique
- Design flat et lumineux
- Boutons arrondis avec effets de survol
- Dégradés bleus
- Visuels pédagogiques et bienveillants

## 🚀 Installation et démarrage

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Clone le repo
git clone [repo-url]
cd LearningPro

# Installe les dépendances
npm install

# Lance le serveur de développement
npm run dev

# Build pour la production
npm run build

# Lint le code
npm run lint
```

## 📚 Documentation

La documentation complète est centralisée dans le dossier `doc/` pour faciliter la navigation.

### Autres ressources
- **Cahier des charges complet** : `doc/project/cahier-des-charges.md` (source de vérité)
- **Philosophie documentaire** : `PERSONA.md`

## 🔧 Stack technique

### Frontend
- React 19.2.0
- TypeScript 5.9.3
- React Router 7.12.0
- Vite 7.2.4
- ESLint 9.39.1

### Infrastructure
- Hébergement : Clever Cloud (France)
- Conformité : RGPD, WCAG 2.1
- Domaine : www.learningpro.fr

### Intégrations prévues
- Google Analytics 4
- Paiement sécurisé (Stripe ou équivalent)
- Moodle LMS
- ERP Dolibarr
- Réseaux sociaux

## 📊 Objectifs année 1 (2026-2027)

| Métrique | Objectif |
|----------|----------|
| Trafic mensuel | 300-600 visiteurs |
| Taux de conversion | 2-3% |
| Leads collectés | 10-20/mois |
| Inscriptions newsletter | 5-10% du trafic |
| Taux de rétention | 20% |

## 🤝 Contribution

Veuillez consulter `CONTRIBUTING.md` pour les directives de contribution et les conventions du projet.

### Points clés
- TypeScript obligatoire pour les nouveaux fichiers
- Respecter la séparation des responsabilités (SRP)
- Centraliser la configuration dans `.env` (préfixe VITE_)
- Commentaires en français, clairs et concis
- Validations intermédiaires avec l'équipe pour les choix structurants

## 📅 Timeline du projet

| Phase | Dates | Jalons |
|-------|-------|--------|
| **Validation** | Nov 2025 | ✅ Cahier des charges validé |
| **Conception** | Déc-Janv 2026 | Maquettes, wireframes |
| **Développement** | Fév-Avril 2026 | Code, intégrations |
| **Évaluation** | Mai 2026 | Tests, ajustements |
| **Mise en ligne** | Juin 2026 | Production |

## 📞 Contacts

- **Commanditaire** : Latifa Lhami (lhamilatifa@gmail.com | 07.66.46.62.19)
- **Responsable projet** : Christophe Herrou

## 📋 License et propriété intellectuelle

Ce projet est propriété de Learning Pro et développé par les étudiants de Sup de Vinci.

---

**Dernière mise à jour** : 26 janvier 2026
install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x)
and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom)
for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            // Other configs...
            // Enable lint rules for React
            reactX.configs['recommended-typescript'],
            // Enable lint rules for React DOM
            reactDom.configs.recommended,
        ],
        languageOptions: {
            parserOptions: {
                project: ['./tsconfig.node.json', './tsconfig.app.json'],
                tsconfigRootDir: import.meta.dirname,
            },
            // other options...
        },
    },
])
```