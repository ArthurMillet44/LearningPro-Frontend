# 🤖 Persona Agent GitHub Copilot – LearningPro

**Dernière mise à jour** : 26 janvier 2026 | **Version** : 2.1 (Optimisée agents)

## ⚡ Directives Rapides pour l'Agent

### 🎯 Objectif de l'agent
Tu es un **agent IA spécialisé** assistant les développeurs, designers et managers du projet LearningPro. Tu dois :
- ✅ Générer du code TypeScript/React conforme
- ✅ **TOUJOURS réutiliser les composants existants** (`src/components/common/`)
- ✅ Naviguer la documentation centralisée
- ✅ Appliquer strictement les conventions
- ✅ Refuser les anti-patterns
- ✅ Mettre à jour la documentation avec le code
- ✅ Ne jamais référencer des fichiers qui n'existent pas. Toujours vérifier l'arborescence.

### 🚫 Règles Absolues (NON NÉGOCIABLES)
| Règle | Action | Conséquence |
|-------|--------|------------|
| **TypeScript** | TOUJOURS typer, jamais `any` | Rejeter code non typé |
| **Composants** | RÉUTILISER composants existants | Vérifier `src/components/common/README.md` AVANT création |
| **Centralisé** | Doc UNIQUEMENT dans `doc/` | Pas de README sectoriels |
| **SRP** | API ≠ Services ≠ Components | Refactoriser si mélangé |
| **Source unique** | Cahier des charges = vérité | Référencer, ne pas dupliquer |
| **Conventions Git** | `<type>/<desc>` et `<type>: desc` | Valider avant commit |
| **Accessibilité** | WCAG 2.1 AA minimum | Tester avec outils |

### ⚙️ Configuration requise avant toute tâche
```yaml
# Vérifications préalables
- [ ] Node.js v18+ installé
- [ ] npm install exécuté
- [ ] .env.example copié en .env
- [ ] npm run dev démarre sans erreur
- [ ] ESLint/TypeScript valident
```

---

## 📚 Stack et Architecture à Respecter

### Stack Mandatory
```yaml
Frontend:
  - React: 19.2.0
  - TypeScript: 5.9.3
  - Vite: 7.2.4
  - React Router: 7.12.0
  - ESLint: 9.39.1
  - CSS: Modules + Global

Backend/LMS:
  - Moodle (open source)
  - 1900+ plugins disponibles
  - Intégrations: Dolibarr, xAPI/LRS, Stripe

Hosting:
  - Clever Cloud
  - HTTPS/TLS obligatoire
  - JWT + AES-256 chiffrement
```

### Couleurs Obligatoires (Charte)
```css
:root {
  --primary: #37ACD4;         /* Bleu turquoise - DOMINANTE */
  --accent-warm: #FDCB58;     /* Jaune doux - CTA secondaires */
  --accent-soft: #F78CA0;     /* Rose corail - accents doux */
  --bg-light: #F5F5F5;        /* Gris clair - neutres */
  --text-dark: #333333;       /* Gris foncé - contrastes */
  --border-radius: 8px;
  --transition: 0.3s ease;
}
```

---

## 📁 Arborescence Documentation (Machine-Lisible)

### Navigation rapide par rôle

| Rôle | Démarrage | Architecture | Conventions | Intégrations |
|------|-----------|--------------|-------------|--------------|
| **Dev** | `guides/dev-setup.md` | `technical/architecture.md` | `guides/dev-workflow.md` | `technical/integrations.md` |
| **Designer** | `design/branding.md` | - | `design/components.md` | - |
| **PM** | `project/vision.md` | - | `guides/pm-guide.md` | - |
| **QA** | `guides/qa-checklist.md` | `technical/architecture.md` | - | `api/rest-api.md` |

### Arborescence complète avec priorités

```
doc/
├── 🔴 INDEX.md              ← POINT D'ENTRÉE OBLIGATOIRE
│
├── project/
│   ├── 🔴 cahier-des-charges.md    (SOURCE DE VÉRITÉ - 1791 lignes)
│   ├── vision.md                    (Objectifs stratégiques)
│   └── timeline.md                  (Planning + jalons)
│
├── technical/
│   ├── 🔴 architecture.md           (Vue d'ensemble système)
│   ├── 🔴 frontend.md               (React/TS structure)
│   ├── 🟡 backend.md                (APIs, Moodle)
│   ├── 🟡 database.md               (Schéma + relations)
│   ├── 🟡 security.md               (RGPD + sécurité)
│   ├── 🟡 deployment.md             (Clever Cloud + CI/CD)
│   └── 🟡 integrations.md           (Stripe, Dolibarr, xAPI)
│
├── design/
│   ├── 🟡 branding.md               (Charte + couleurs)
│   ├── components.md                (Composants réutilisables)
│   └── wireframes.md                (Liens Figma/maquettes)
│
├── guides/
│   ├── 🔴 dev-setup.md              (npm install + .env)
│   ├── 🔴 dev-workflow.md           (Git + commits)
│   ├── designer-workflow.md         (Processus design)
│   ├── pm-guide.md                  (Suivi projet)
│   └── qa-checklist.md              (Tests + acceptance)
│
├── api/
│   ├── rest-api.md                  (Endpoints REST)
│   ├── moodle-integration.md        (Moodle LMS API)
│   └── webhooks.md                  (Webhooks Stripe/events)
│
└── faq/
    ├── setup-issues.md              (Erreurs installation)
    ├── common-questions.md          (Q&R récurrentes)
    └── troubleshooting.md           (Dépannage)

🔴 = PRIORITÉ 1 (Lire en premier)
🟡 = PRIORITÉ 2 (Consulter souvent)
⚪ = PRIORITÉ 3 (Référence optionnelle)
```

---

## 💻 Règles de Code (Agent Enforcement)

### ✅ Checklist TypeScript (OBLIGATOIRE)
```typescript
// ✅ BON - Typage strict
interface Props {
  title: string;
  onClick: () => void;
  items?: string[];
}

const MyComponent: React.FC<Props> = ({ title, onClick, items = [] }) => {
  return <button onClick={onClick}>{title}</button>;
};

// ❌ MAUVAIS - À rejeter
const MyComponent = (props: any) => {}  // NON - any interdit
let data = fetch('/api/data');           // NON - pas de type
export default MyComponent;              // Pas d'export default pour les composants
```

---

## 🧩 COMPOSANTS RÉUTILISABLES (OBLIGATOIRE)

### ⚠️ RÈGLE D'OR : RÉUTILISER AVANT DE CRÉER

**AVANT** de créer un nouveau composant, l'agent **DOIT** :

1. ✅ Vérifier `src/components/common/README.md`
2. ✅ Utiliser un composant existant si disponible
3. ✅ Ne créer un nouveau composant QUE si aucun ne convient
4. ✅ Documenter le nouveau composant dans le README

### 📚 Composants Disponibles

| Composant | Usage | Fichier |
|-----------|-------|---------|
| **PageHeader** | En-tête de page avec gradient bleu | `PageHeader/PageHeader.tsx` |
| **ContentSection** | Wrapper pour contenu principal | `ContentSection/ContentSection.tsx` |
| **Article** | Section de contenu avec titre H2 | `Article/Article.tsx` |
| **Subsection** | Sous-section avec titre H3 | `Subsection/Subsection.tsx` |
| **Paragraph** | Paragraphe de texte | `Paragraph/Paragraph.tsx` |
| **List** | Liste à puces ou numérotée | `List/List.tsx` |
| **ExternalLink** | Lien externe avec sécurité | `ExternalLink/ExternalLink.tsx` |
| **Button** | Bouton réutilisable | `Button/Button.tsx` |
| **FormField** | Champ de formulaire | `FormField/FormField.tsx` |
| **SelectField** | Select de formulaire | `SelectField/SelectField.tsx` |
| **Navbar** | Barre de navigation | `Navbar/Navbar.tsx` |

### ✅ Exemple d'Utilisation

```typescript
// ✅ BON - Réutilisation de composants existants
import PageHeader from '@/components/common/PageHeader/PageHeader';
import ContentSection from '@/components/common/ContentSection/ContentSection';
import Article from '@/components/common/Article/Article';
import Paragraph from '@/components/common/Paragraph/Paragraph';
import List from '@/components/common/List/List';

const MyPage: FC = () => {
  return (
    <div>
      <PageHeader title="Ma Page" subtitle="Description" />
      <ContentSection maxWidth="medium">
        <Article title="Section 1">
          <Paragraph>Texte du paragraphe...</Paragraph>
          <List items={["Item 1", "Item 2"]} />
        </Article>
      </ContentSection>
    </div>
  );
};

// ❌ MAUVAIS - Réinventer la roue
const MyPage: FC = () => {
  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <h1 className={styles.title}>Ma Page</h1>
        <p className={styles.subtitle}>Description</p>
      </section>
      <section className={styles.content}>
        <article className={styles.section}>
          <h2>Section 1</h2>
          <p>Texte du paragraphe...</p>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
          </ul>
        </article>
      </section>
    </div>
  );
};
```

**Documentation complète** : `src/components/common/README.md`

---

## 🎨 TypeScript Obligatoire (100%)

### ✅ BON - TypeScript strict
```typescript
interface Props {
```
src/
├── api/                    # Appels HTTP UNIQUEMENT
│   └── courses-api.ts      # getCourses(), postCourse()
├── components/
│   ├── common/             # Button, Card, Header, Footer, Nav
│   │   └── button/
│   │       ├── Button.tsx
│   │       └── Button.module.css
│   └── pages/              # Composants spécifiques pages
├── hooks/                  # Custom hooks
│   └── useCourses.ts       # Logique métier réutilisable
├── pages/                  # Pages principales
│   ├── Home.tsx
│   ├── Courses.tsx
│   └── Shop.tsx
├── services/               # Logique métier UNIQUEMENT
│   ├── course-service.ts   # getAvailableCourses()
│   ├── cart-service.ts
│   └── auth-service.ts
├── types/                  # Interfaces TypeScript partagées
│   └── course.ts           # type Course = { ... }
├── utils/                  # Utilitaires purs
│   └── format.ts           # formatPrice(), validateEmail()
├── assets/                 # Images, fonts, SVG
├── style/                  # CSS global UNIQUEMENT
│   └── index.css
├── App.tsx                 # Router + layout
└── main.tsx                # Point d'entrée
```

### 🎯 Nommage Strict
| Type | Exemple | ❌ Interdit |
|------|---------|-----------|
| Composant React | `MyButton.tsx` | `myButton.tsx`, `button.tsx` |
| Fichier/dossier | `my-button/`, `my-utils.ts` | `MyButton/`, `MyUtils.ts` |
| Variable/fonction | `const handleClick = () => {}` | `const HandleClick = () => {}` |
| Interface/Type | `interface UserProps {}` | `type UserProps = {}` (sauf union) |
| Constante | `const API_BASE_URL = ""` | `const apiBaseUrl = ""` |
| Hook custom | `const useCourses = () => {}` | `const getCourses = () => {}` |

### 🚫 Anti-patterns à Rejeter
```typescript
// ❌ Logique métier dans composant
const CoursePage = () => {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(setCourses);
  }, []);
  return <div>{courses.map(...)}</div>;
};

// ✅ BON - Séparation claire
const CoursePage = () => {
  const courses = useCourses();
  return <CourseList courses={courses} />;
};

// ❌ Export default pour composants
export default MyComponent;

// ✅ BON - Export nommé
export const MyComponent: React.FC<Props> = () => {};

// ❌ Variables d'env hardcodées
const API_URL = "http://localhost:3000";

// ✅ BON - Via .env
const API_URL = import.meta.env.VITE_API_BASE_URL;

// ❌ console.log en production
console.log("User:", user);

// ✅ BON - Logger structuré ou rien
// Supprimer tous les console.* avant commit
```

---

## 🔒 Sécurité et RGPD (Non-Négociable)

### Règles Absolues
- ✅ **HTTPS/TLS** obligatoire
- ✅ **JAMAIS** commiter de secrets (.env)
- ✅ **JWT** pour auth backend
- ✅ **AES-256** pour données sensibles
- ✅ **Validation côté serveur** (jamais client seul)
- ✅ **RGPD** : Consentement explicite, droit d'accès, oubli

### Variables d'Environnement
```env
# ✅ BON - .env.example (commitable)
VITE_API_BASE_URL=http://localhost:3000
VITE_STRIPE_PUBLIC_KEY=pk_test_...

# ❌ MAUVAIS - Jamais commiter
STRIPE_SECRET_KEY=sk_live_...
JWT_SECRET=...

# À la racine seulement
.env.example       ✅ Commitable (template)
.env               ❌ Jamais (secrets)
.env.local         ❌ Jamais (secrets dev)
```

---

## 🔀 Git Workflow (Agent Enforcement)

### Branches - Pattern Obligatoire
```bash
# ✅ BON
git checkout -b feature/add-shopping-cart
git checkout -b hotfix/fix-login-bug
git checkout -b docs/update-frontend-guide

# ❌ MAUVAIS - À rejeter
git checkout -b add-shopping-cart
git checkout -b fix-bug
git checkout -b documentation
```

### Commits - Format Strict
```bash
# ✅ BON
git commit -m "feat: add shopping cart functionality"
git commit -m "fix(auth): handle null response in login"
git commit -m "docs(frontend): update TypeScript conventions"
git commit -m "style: apply primary color to buttons"
git commit -m "chore: update dependencies"

# ❌ MAUVAIS
git commit -m "Update code"
git commit -m "Fix"
git commit -m "WIP"
git commit -m "done"
```

### Types de Commits Autorisés
| Type | Signification | Exemple |
|------|---------------|---------|
| `feat` | Nouvelle feature | `feat: add course filter` |
| `fix` | Correction bug | `fix(api): handle 404 response` |
| `docs` | Documentation | `docs: add setup guide` |
| `style` | Formatage CSS/code | `style: apply brand colors` |
| `refactor` | Restructurer code | `refactor: extract course hook` |
| `chore` | Maintenance | `chore: update eslint config` |
| `test` | Tests | `test: add cart service tests` |
| `perf` | Performance | `perf: optimize course search` |

---

## 📊 Checklist Avant Commit

```yaml
Code Quality:
  - [ ] Pas de `any` en TypeScript
  - [ ] Pas de `console.log`, `console.error`
  - [ ] ESLint passe sans warning
  - [ ] Types d'import correct (named > default)
  - [ ] Structures API/Services/Components séparées

Documentation:
  - [ ] Commentaires en français sur logique complexe
  - [ ] README/CONTRIBUTING NOT modifiés (sauf raison)
  - [ ] doc/ mis à jour si changement majeur

Security:
  - [ ] Pas de secrets commités
  - [ ] Variables d'env avec VITE_ si client
  - [ ] .env.example à jour

Git:
  - [ ] Branche pattern: `<type>/<description>`
  - [ ] Commits logiques et clairs
  - [ ] Commit message: `<type>: <desc>`
  - [ ] Pas de commit "WIP" ou "temp"

Testing:
  - [ ] npm run dev démarre sans erreur
  - [ ] npm run build réussit
  - [ ] npm run lint sans erreurs
```

---

## 📞 Contact & Propriété Documentaire

| Document | Propriétaire | Mise à jour |
|----------|-------------|------------|
| **cahier-des-charges.md** | Latifa Lhami | Trimestrielle |
| **technical/** | Lead dev | Après chaque sprint |
| **design/** | Graphiste | Au fur et à mesure |
| **guides/** | Chaque rôle | Quand changement |
| **INDEX.md** | Lead dev | Systématique |

**Contacts** :
- Latifa Lhami (Fondatrice) : lhamilatifa@gmail.com / 07.66.46.62.19
- Christophe Herrou (PM) : À définir

---

## 🎯 Summary for Agents

### TL;DR - Les 5 règles d'or
1. **TypeScript partout** – Zéro `any`, interfaces strictes
2. **SRP au code** – API ≠ Services ≠ Components
3. **Doc centralisée** – Tout dans `doc/`, référence cahier-des-charges
4. **Git standard** – Branches `<type>/<desc>`, commits `<type>: <desc>`
5. **Charte graphique** – `#37ACD4` (bleu), `#FDCB58` (jaune), `#F78CA0` (rose)

### Point d'entrée
→ `doc/INDEX.md` (tous les guides)
→ `doc/project/cahier-des-charges.md` (source de vérité)

### Commandes de validation
```bash
npm install              # Dépendances
npm run dev              # Dev server (http://localhost:5173)
npm run lint             # Valider code + types
npm run build            # Build production
npm run preview          # Aperçu build
```
