# 👨‍💻 Workflow développement

Conventions Git, processus de contribution, et bonnes pratiques.

## Branches

**Convention** : `<type>/<description>`

**Types** :
- `feature/` – Nouvelles fonctionnalités
- `hotfix/` – Corrections urgentes
- `docs/` – Documentation
- `chore/` – Maintenance
- `test/` – Tests
- `style/` – Refactorisation

**Exemples** :
```
feature/add-shopping-cart
hotfix/fix-login-bug
docs/update-readme
```

## Commits

**Convention** : `<type>: <description>`

```bash
git commit -m "feat: add shopping cart functionality"
git commit -m "fix(api): handle null response"
git commit -m "docs: update architecture guide"
```

## Pull Requests

### Avant de créer une PR
- [ ] Tester localement (`npm run dev`)
- [ ] Lancer `npm run lint` sans erreurs
- [ ] Commits clairs et logiques
- [ ] Documentation mise à jour si nécessaire

### Description PR
```markdown
## Changement
Brief description

## Type
- [x] Nouvelle fonctionnalité
- [ ] Correction bug
- [ ] Documentation

## Checklist
- [ ] Tests locaux OK
- [ ] Lint OK
- [ ] Pas de console.log
- [ ] Pas de secrets
```

## Conventions de code

### TypeScript
```typescript
// ✅ Toujours typer
interface Props {
  title: string;
  onClick: () => void;
}

const MyComponent: FC<Props> = ({ title, onClick }) => {
  // ...
};

// ❌ Éviter
const data: any = {}; // Non typé
```

### Nommage
- **Composants** : PascalCase → `MyButton.tsx`
- **Variables** : camelCase → `const userName = "John"`
- **Dossiers** : kebab-case → `my-component/`

### Structure imports
```typescript
// Ordre : React, dépendances, local
import { useState, FC } from 'react';
import { useLocation } from 'react-router-dom';
import MyComponent from './MyComponent';
import styles from './MyComponent.module.css';
```

## Avant chaque commit

```bash
# 1. Linter le code
npm run lint

# 2. Pas de console.log
grep -r "console.log" src/ # ❌ Si résultats

# 3. Pas de secrets
grep -r "SECRET_KEY\|password\|token" src/ # ❌ Si résultats

# 4. Commits logiques
git log --oneline origin/develop.. # Vérifier les commits

# 5. Tester localement
npm run dev
```

---

Détails complets → `../../CONTRIBUTING.md`
