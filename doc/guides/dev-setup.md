# 🚀 Setup développement

Installation et configuration de l'environnement de développement.

## Prérequis

- Node.js 18+ (vérifier avec `node --version`)
- npm 8+ (vérifier avec `npm --version`)
- Git

## Installation

### 1. Cloner le repository
```bash
git clone [repo-url]
cd LearningPro
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configurer les variables d'environnement
```bash
cp .env.example .env
# Éditer .env avec les bonnes valeurs
```

### 4. Lancer le serveur de développement
```bash
npm run dev
```

Le site est disponible à `http://localhost:5173`

## Commandes disponibles

```bash
npm run dev      # Démarrer le dev server
npm run build    # Build production
npm run lint     # Vérifier le linting
npm run preview  # Aperçu du build production
```

## Vérification installation

```bash
# Vérifier que tout fonctionne
npm run lint

# Tester un build
npm run build
npm run preview
```

## Dossier `.env`

Variables critiques à configurer :

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_DOMAIN=learningpro.fr
VITE_STRIPE_PUBLIC_KEY=pk_...
VITE_MOODLE_BASE_URL=https://moodle.learningpro.fr
```

Voir `.env.example` pour la liste complète.

## Troubleshooting

| Problème | Solution |
|----------|----------|
| `npm install` échoue | Vérifier Node.js 18+, nettoyer avec `npm cache clean --force` |
| Port 5173 déjà utilisé | `npm run dev -- --port 3000` |
| Lint errors | `npm run lint` pour voir les erreurs |

---

Détails → `dev-workflow.md`
 