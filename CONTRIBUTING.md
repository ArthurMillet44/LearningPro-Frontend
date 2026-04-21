# 🤝 Guide de contribution – LearningPro

Bienvenue dans l'équipe LearningPro ! Ce guide décrit comment contribuer efficacement au projet.

## 📋 Avant de commencer

1. **Lire la documentation** :
   - `README.md` – Vue d'ensemble du projet
   - `QUICKSTART.md` – Informations clés
   - `.github/copilot-instructions.md` – Conventions et architecture
   - `RESOURCES.md` – Guide de navigation

2. **Mettre en place l'environnement** :
   ```bash
   npm install
   cp .env.example .env
   # Remplir les variables d'environnement
   npm run dev
   ```

3. **Valider vos outils** :
   ```bash
   npm run lint
   ```

## 🌳 Workflow Git

### 1. Branches

**Convention** : `<type>/<description>`

**Types autorisés** :
- `feature/` – Nouvelles fonctionnalités
- `hotfix/` – Corrections urgentes
- `docs/` – Documentation
- `chore/` – Maintenance
- `test/` – Tests
- `style/` – Refactorisation de code
- `perf/` – Optimisations

**Exemples** :
```
feature/add-cart-functionality
hotfix/fix-login-bug
docs/update-readme
chore/update-dependencies
```

### 2. Commits

**Convention** : `<type>: <description>`

**Types de commits** :
- `feat` – Nouvelle fonctionnalité
- `fix` – Correction de bug
- `docs` – Documentation
- `style` – Formatage/refactorisation
- `test` – Tests
- `chore` – Maintenance
- `perf` – Optimisations
- `ci` – CI/CD

**Exemples** :
```
feat: add shopping cart feature
fix(api): handle null response
docs: update configuration guide
```

### 3. Pull Requests

**Avant de créer une PR** :
- [ ] Tester localement avec `npm run dev`
- [ ] Lancer `npm run lint` sans erreurs
- [ ] Écrire des commits clairs et logiques
- [ ] Mettre à jour la documentation si nécessaire

**Description de PR** :
```markdown
## Changement
Brève description du changement

## Type de changement
- [ ] Nouvelle fonctionnalité
- [ ] Correction de bug
- [ ] Documentation
- [ ] Refactorisation

## Checklist
- [ ] Tests locaux passés
- [ ] Lint passé (`npm run lint`)
- [ ] Documentation mise à jour
- [ ] Pas de variables d'environnement en dur
- [ ] Pas de logs de debug laissés
```

## 🏗️ Conventions de code

### TypeScript et React

✅ **À FAIRE** :
```typescript
// Utiliser PascalCase pour les composants
const MyComponent: React.FC<Props> = ({ prop1, prop2 }) => {
  // Logique du composant
  return <div>Contenu</div>;
};

// Utiliser camelCase pour les variables/fonctions
const handleClick = () => {};
const apiUrl = process.env.VITE_API_BASE_URL;

// Documenter les fonctions complexes
/**
 * Récupère les formations de l'utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Promise<Formation[]>
 */
const getUserFormations = async (userId: string): Promise<Formation[]> => {
  // Implémentation
};
```

❌ **À NE PAS FAIRE** :
```typescript
// Ne pas utiliser any
const data: any = fetchData();

// Ne pas disperser les appels API dans les composants
const MyComponent = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData); // ❌
  }, []);
};

// Ne pas laisser de code en dur
const API_URL = 'https://api.example.com'; // ❌
const API_URL = process.env.VITE_API_BASE_URL; // ✅
```

### Architecture

**Séparation des responsabilités** :
- **API** (`src/api/`) : Appels HTTP uniquement
- **Services** (`src/services/`) : Logique métier
- **Components** (`src/components/`) : UI et présentation
- **Hooks** (`src/hooks/`) : Logique réutilisable

**Exemple** :
```typescript
// ❌ MAUVAIS : logique dans le composant
const CoursePage = () => {
  const [cours, setCours] = useState([]);
  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(setCours);
  }, []);
  return <div>{cours.map(c => <p>{c.title}</p>)}</div>;
};

// ✅ BON : séparation claire
// src/api/courses.ts
export const getCourses = () => fetch('/api/courses').then(r => r.json());

// src/hooks/useCourses.ts
export const useCourses = () => {
  const [cours, setCours] = useState([]);
  useEffect(() => {
    getCourses().then(setCours);
  }, []);
  return cours;
};

// src/components/pages/CoursePage.tsx
const CoursePage = () => {
  const cours = useCourses();
  return <div>{cours.map(c => <p>{c.title}</p>)}</div>;
};
```

### Fichiers et dossiers

**Convention** : `kebab-case`

```
✅ CORRECT
src/
  api/
    user-api.ts
    course-api.ts
  components/
    shopping-cart/
      ShoppingCart.tsx
      ShoppingCart.module.css
    product-card/
      ProductCard.tsx

❌ INCORRECT
src/
  api/
    userApi.ts
    courseApi.ts
  components/
    ShoppingCart/
      shoppingCart.tsx
```

## 🎨 CSS et styles

**Conventions** :
- Utiliser CSS Modules pour les composants
- Styles globaux dans `src/style/index.css`
- Respirer la charte graphique (couleurs, typographie)
- Mobile-first, responsive design

**Exemple** :
```css
/* ShoppingCart.module.css */
.container {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.button {
  background-color: #37ACD4; /* Bleu turquoise principal */
  color: white;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: #2ba3c7;
}
```

## 🧪 Tests

Tests attendus lors de l'implémentation de nouveaux écrans.

**Exemple** :
```typescript
// CourseCard.test.tsx
import { render, screen } from '@testing-library/react';
import { CourseCard } from './CourseCard';

describe('CourseCard', () => {
  it('affiche le titre du cours', () => {
    render(<CourseCard course={{ title: 'React Basics', price: 99 }} />);
    expect(screen.getByText('React Basics')).toBeInTheDocument();
  });

  it('affiche le prix formaté', () => {
    render(<CourseCard course={{ title: 'React', price: 99 }} />);
    expect(screen.getByText('99 €')).toBeInTheDocument();
  });
});
```

## 📚 Documentation

**À documenter obligatoirement** :
- Fonctions complexes ou non triviales
- Composants avec props complexes
- Services métier
- Configurations
- Décisions architecturales

**Exemple** :
```typescript
/**
 * Hook pour récupérer et mettre en cache les formations de l'utilisateur
 * Inclut la gestion de la pagination et du filtrage
 * 
 * @param userId - ID de l'utilisateur
 * @param filters - Options de filtrage (optionnel)
 * @returns { formations: Formation[], loading: boolean, error: Error | null }
 * 
 * @example
 * const { formations, loading } = useUserFormations('user-123', { category: 'React' });
 */
export const useUserFormations = (userId: string, filters?: FilterOptions) => {
  // Implémentation
};
```

## 🔍 Checklist avant de soumettre une PR

- [ ] Code testé localement
- [ ] `npm run lint` passe sans erreurs
- [ ] Pas de `console.log` ou `console.error` laissés
- [ ] Pas de variables d'environnement en dur
- [ ] Fonctions complexes documentées
- [ ] Commits clairs et logiques
- [ ] Description PR complète
- [ ] Aucun fichier `.env` commité
- [ ] TypeScript type-safe (aucun `any`)
- [ ] Pas de secrets/tokens dans le code

## 📞 Besoin d'aide ?

- **Questions techniques** : Contactez un responsable technique
- **Clarifications sur le cahier des charges** : Contactez Christophe Herrou
- **Questions produit** : Contactez Latifa Lhami

## 📅 Réunions et synchronisation

- **Réunions bimensuelles** : Teams/Meet
- **Comptes rendus** : Partagés après chaque réunion
- **Validations intermédiaires** : Points clés du projet

---

**Merci de votre contribution !** 🙏

Dernière mise à jour : 26 janvier 2026
