# CONTRIBUTING

Guide de contribution au projet frontend LearningPro.

## Prérequis

- Node.js 22+

## Installation locale

```bash
git clone <url-du-depot>
cd learningpro
npm install
cp .env.example .env
npm run dev
```

## Workflow Git

### Branches

- `main` — production (déploiement automatique sur Clever Cloud)
- `develop` — intégration, cible de toutes les MR

Toujours créer une branche depuis `develop`. Format de nommage :

```
feature/<description-courte>/<ticket-id>
hotfix/<description-courte>/<ticket-id>
```

Exemples :

```
feature/ajout-page-panier-frontend/LPRO-98
feature/ajout-animations-front/LPRO-134
hotfix/fix-login-redirect/LPRO-85
```

### Cycle de vie d'une MR

1. Créer la branche depuis `develop`
2. Développer et committer
3. Ouvrir une Merge Request vers `develop` sur GitLab
4. Après merge : mettre à jour `CHANGELOG.md`

## Conventions de commit

Format [Conventional Commits](https://www.conventionalcommits.org/) :

```
<type>: <description courte>
```

Types utilisés dans le projet :

| Type    | Usage                                   |
| ------- | --------------------------------------- |
| `feat`  | Nouvelle fonctionnalité                 |
| `fix`   | Correction de bug                       |
| `chore` | Tâche technique sans impact fonctionnel |
| `doc`   | Documentation uniquement                |
| `style` | Formatage ou refactorisation CSS        |
| `test`  | Tests                                   |
| `perf`  | Optimisations                           |

Exemple :

```
feat: ajout de la page de détail des animations
```

## Architecture du code

```
src/
├── tests/        # Tests du projet (inexistant pour le moment)
├── docs/        # Documentation interne
├── api/          # Appels HTTP (fetch natif, un fichier par domaine)
├── assets/       # Images, logos, fonts
├── components/   # Composants React réutilisables
│   ├── common/        # Composants partagés (Button, Card, Navbar, etc.)
│   └── <nom_page>/   # Composants propres à une seule page
├── hooks/        # Custom hooks
├── pages/        # Pages organisées par sous-dossiers
├── services/     # Logique métier (auth)
├── style/        # CSS global (index.css)
├── types/        # Interfaces TypeScript
└── utils/        # Utilitaires partagés
```

## Conventions de nommage

- Composants et pages : `PascalCase` (`MyComponent.tsx`)
- Fichiers et dossiers : `kebab-case` (`my-component/`)
- Variables et fonctions : `camelCase`
- Variables CSS : `--kebab-case`

## Versionnage et CHANGELOG

Une MR mergée dans `develop` = un incrément de version.

Format :

```markdown
## [X.X.X] - AAAA-MM-JJ - Titre de la fonctionnalité (LPRO-xxx)

**Branche :** `feature/...`

### Added

- ...

### Changed

- ...

### Fixed

- ...
```
