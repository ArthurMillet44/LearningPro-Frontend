# 🤖 Copilot Instructions – LearningPro

**À LIRE SYSTÉMATIQUEMENT AVANT TOUTE TÂCHE**

Ce fichier contient le contexte complet du projet. Il est toujours pris en compte lors de chaque demande.

---

## 🔑 RÉFÉRENCE OBLIGATOIRE : PERSONA.md

⚠️ **IMPORTANT POUR LES AGENTS** ⚠️

Avant de procéder à TOUTE tâche, l'agent DOIT lire `.github/PERSONA.md` qui contient :

- ✅ Directives rapides pour l'agent (objectif, règles absolues)
- ✅ 6 règles non-négociables avec conséquences
- ✅ Stack et architecture à respecter
- ✅ 15+ exemples de code ✅/❌ avec raisons de rejet
- ✅ Nommage strict, structure dossiers, anti-patterns
- ✅ Checklist de validation avant commit
- ✅ Format Git strict (branches, commits)

**→ Lire `.github/PERSONA.md` avant chaque demande**

---

---

## 🎯 CONTEXTE DU PROJET (À RETENIR TOUJOURS)

### Identité

- **Nom** : Learning Pro
- **Type** : Organisme de formation en digitalisation et ingénierie pédagogique
- **Fondatrice** : Latifa Lhami
- **Responsable projet** : Christophe Herrou
- **Équipe** : Étudiants Sup de Vinci (web + graphisme)
- **Localisation** : Dreux (28), France
- **Mise en ligne** : Juin 2026

### Deux piliers du projet

1. **Site web vitrine** (React 19 + TypeScript + Vite)
	- Attractif, responsive, boutique e-commerce, blog
	- Pages : Accueil, Formations, Services, Boutique, Blog, À propos, Contact
	- Intégrations : Stripe, Google Analytics, CRM, newsletter, Moodle LMS

2. **Plateforme LMS** (Moodle + plugins)
	- Gestion complète de la formation
	- Intégrations : Dolibarr ERP, xAPI/LRS, classe virtuelle, IA
	- 1900+ plugins disponibles, solution proven et pérenne

### Valeurs fondamentales

- 🤝 Approche **humaine et sur mesure**
- 🚀 **Pédagogies innovantes** et expertise digitale
- ♿ **Accessibilité** et **inclusivité**
- 🔐 **Conformité RGPD** stricte

### Objectifs année 1 (2026-2027)

- Trafic : 300-600 visiteurs/mois
- Conversion : 2-3% (10-20 leads/mois)
- Newsletter : 5-10% du trafic
- Rétention : 20%

---

## 📁 STRUCTURE DOCUMENTATION (OBLIGATOIRE)

**POINT D'ENTRÉE UNIQUE** : `doc/INDEX.md`

La documentation est **centralisée dans `doc/`** avec arborescence stricte :

```
doc/
├── INDEX.md                    ← Point d'entrée (tous les rôles commencent ici)
├── project/
│   └── cahier-des-charges.md  ← SOURCE DE VÉRITÉ (1791 lignes exhaustives)
├── technical/
│   ├── architecture.md        (flux, services, intégrations)
│   ├── frontend.md            (React, TypeScript, structure)
│   ├── backend.md             (APIs, services)
│   ├── database.md            (schéma, relations)
│   ├── security.md            (RGPD, auth, chiffrement)
│   ├── deployment.md          (Clever Claud, CI/CD)
│   └── integrations.md        (Stripe, Moodle, Dolibarr, xAPI)
├── design/
│   ├── branding.md            (charte : couleurs #37ACD4, #FDCB58, #F78CA0)
│   ├── components.md          (composants réutilisables)
│   └── wireframes.md          (maquettes, liens Figma)
├── guides/
│   ├── dev-setup.md           (installation env dev)
│   ├── dev-workflow.md        (Git, commits, conventions)
│   ├── designer-workflow.md   (processus design)
│   ├── pm-guide.md            (responsable projet)
│   └── qa-checklist.md        (QA/testing)
├── api/
│   ├── rest-api.md            (endpoints REST)
│   ├── moodle-integration.md  (API Moodle)
│   └── webhooks.md            (webhooks)
└── faq/
    ├── setup-issues.md        (problèmes installation)
    ├── common-questions.md    (Q&R)
    └── troubleshooting.md     (dépannage)
```

**RÈGLES IMMUABLES** :

- ✅ Tout dans `doc/` (pas de docs éparses)
- ✅ SOURCE UNIQUE : cahier-des-charges.md (ne pas dupliquer)
- ✅ Index.md = point d'entrée unique pour navigation
- ✅ Pas de doc pour chaque petite tâche
- ✅ Guides globaux par domaine, pas par feature

---

## 💻 CONVENTIONS DE CODE (OBLIGATOIRE)

### Langage et frameworks

- **TypeScript** : OBLIGATOIRE pour tous les nouveaux fichiers (aucune exception)
- **React** : 19.2.0 (Functional components + hooks, PAS de class components)
- **Build** : Vite 7.2.4
- **Routing** : React Router 7.12.0
- **Styling** : CSS Modules + CSS global
- **Linting** : ESLint 9.39.1

### Structure des dossiers `src/`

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
└──	src/
	├── api/                        # Appels HTTP (fetch natif)
	├── assets/                     # Images, logos, fonts
	├── components/                 # Composants React réutilisables
	│   ├── common/                 # Button, Card, Header, Footer, Navbar
	│   │   └── App/                # Composant App (routage)
	│   │       └── App.tsx         # Routage principal
	│   └── pages/                  # Composants page-spécifiques
	├── hooks/                      # Custom hooks (useCourses, useCart, etc.)
	├── pages/                      # Pages organisées par sous-dossiers
	│   ├── contact/                # Page de contact
	│   ├── home/                   # Page d'accueil (futur)
	│   └── main.tsx                # Point d'entrée
	├── services/                   # Logique métier (auth, cart, payment, analytics)
	├── style/                      # CSS global (index.css)
	├── types/                      # Interfaces TypeScript
	└── utils/                      # Utilitaires (formatage, validation, constants)
```

**Important** : Chaque page a son propre sous-dossier contenant :

- `[PageName].tsx` – Composant page
- `[PageName].module.css` – Styles spécifiques
- Fichiers supplémentaires si nécessaire (hooks, types, etc.)

### Nommage strict

- **Composants React** : PascalCase → `MyButton.tsx`
- **Fichiers/dossiers** : kebab-case → `my-button/`, `my-utils.ts`
- **Variables/fonctions** : camelCase → `const handleClick = () => {}`
- **Constantes** : UPPER_SNAKE_CASE → `const API_BASE_URL = "..."`

### TypeScript obligatoire

```typescript
// ✅ OBLIGATOIRE : Toujours typer
interface Props {
    title: string;
    onClick: () => void;
    items?: Item[];
}

const MyComponent: React.FC<Props> = ({title, onClick, items = []}) => {
    return <button onClick = {onClick} > {title} < /button>;
};

export default MyComponent;

// ❌ INTERDIT
const data: any = fetchData();  // any = erreur architecturale
```

---

## 🧩 COMPOSANTS RÉUTILISABLES (RÈGLE OBLIGATOIRE)

### ⚠️ AVANT DE CRÉER UN COMPOSANT

**RÈGLE ABSOLUE** : L'agent **DOIT TOUJOURS** :

1. ✅ Consulter `src/components/common/README.md`
2. ✅ Vérifier si un composant existant répond au besoin
3. ✅ Réutiliser le composant existant en priorité
4. ✅ Ne créer un nouveau composant QUE si aucun ne convient
5. ✅ Documenter tout nouveau composant dans le README

### 📦 Composants Disponibles

| Composant | Usage | Import |
|-----------|-------|--------|
| **PageHeader** | En-tête de page avec gradient | `import PageHeader from '@/components/common/PageHeader/PageHeader'` |
| **ContentSection** | Wrapper de contenu centré | `import ContentSection from '@/components/common/ContentSection/ContentSection'` |
| **Article** | Section avec titre H2 | `import Article from '@/components/common/Article/Article'` |
| **Subsection** | Sous-section avec titre H3 | `import Subsection from '@/components/common/Subsection/Subsection'` |
| **Paragraph** | Paragraphe de texte | `import Paragraph from '@/components/common/Paragraph/Paragraph'` |
| **List** | Liste à puces/numérotée | `import List from '@/components/common/List/List'` |
| **ExternalLink** | Lien externe sécurisé | `import ExternalLink from '@/components/common/ExternalLink/ExternalLink'` |
| **Button** | Bouton réutilisable | `import Button from '@/components/common/Button/Button'` |
| **FormField** | Champ de formulaire | `import FormField from '@/components/common/FormField/FormField'` |
| **SelectField** | Select de formulaire | `import SelectField from '@/components/common/SelectField/SelectField'` |

### ✅ Exemple : Page avec composants réutilisables

```typescript
// ✅ BON - Utilisation de composants existants
import PageHeader from '@/components/common/PageHeader/PageHeader';
import ContentSection from '@/components/common/ContentSection/ContentSection';
import Article from '@/components/common/Article/Article';
import Paragraph from '@/components/common/Paragraph/Paragraph';
import List from '@/components/common/List/List';
import ExternalLink from '@/components/common/ExternalLink/ExternalLink';

const MentionsLegales: FC = () => {
  return (
    <div>
      <PageHeader 
        title="Mentions Légales" 
        subtitle="Dernière mise à jour le 29/01/2026"
      />
      
      <ContentSection maxWidth="medium">
        <Article title="1. Éditeur du site">
          <Paragraph>
            Learning Pro, organisme de formation professionnelle.
          </Paragraph>
          <List items={[
            "SIRET : En cours",
            "Adresse : Eure et Loir",
            "Email : contact@learning-pro.com"
          ]} />
        </Article>
        
        <Article title="2. Contact">
          <Paragraph>
            Pour toute question :{' '}
            <ExternalLink href="mailto:contact@learning-pro.com" variant="email">
              contact@learning-pro.com
            </ExternalLink>
          </Paragraph>
        </Article>
      </ContentSection>
    </div>
  );
};

// ❌ MAUVAIS - Réinventer les composants
const MentionsLegales: FC = () => {
  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <h1 className={styles.title}>Mentions Légales</h1>
        <p className={styles.subtitle}>Dernière mise à jour le 29/01/2026</p>
      </section>
      <section className={styles.content}>
        <article className={styles.article}>
          <h2 className={styles.articleTitle}>1. Éditeur du site</h2>
          <p className={styles.paragraph}>Learning Pro, organisme...</p>
          <ul className={styles.list}>
            <li>SIRET : En cours</li>
            <li>Adresse : Eure et Loir</li>
          </ul>
        </article>
      </section>
    </div>
  );
};
```

**Documentation complète** : `src/components/common/README.md`

---

### Séparation des responsabilités (STRICT)

```typescript
// ❌ MAUVAIS : Logique métier dans le composant
const CoursePage = () => {
    const [courses, setCourses] = useState([]);
    useEffect(() => {
        fetch('/api/courses').then(r => r.json()).then(setCourses);
    }, []);
    return <div>{
        courses.map(c => <p>{c.title} < /p>)}</div >;
    };

// ✅ BON : Séparation claire

// api/courses-api.ts
    export const getCourses = () => fetch('/api/courses').then(r => r.json());

// services/course-service.ts
    export const getAvailableCourses = async () => {
        const courses = await getCourses();
        return courses.filter(c => c.available);
    };

// hooks/useCourses.ts
    export const useCourses = () => {
        const [courses, setCourses] = useState<Course[]>([]);
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState<Error | null>(null);

        useEffect(() => {
            setLoading(true);
            getAvailableCourses()
                .then(setCourses)
                .catch(setError)
                .finally(() => setLoading(false));
        }, []);

        return {courses, loading, error};
    };

// components/pages/CoursePage.tsx
    const CoursePage: React.FC = () => {
        const {courses, loading, error} = useCourses();
        if (loading) return <p>Chargement
    ...
        </p>;
        if (error) return <p>Erreur < /p>;
        return <div>{courses.map(c => <CourseCard key = {c.id} course = {c}
        />)}</div >;
    }
        ;
```

### Commentaires en français

```typescript
/**
 * Récupère les formations disponibles pour l'utilisateur
 * @param userId - ID de l'utilisateur
 * @returns Liste des formations
 */
const getUserCourses = async (userId: string): Promise<Course[]> => {
        // Appel API avec gestion d'erreur
        const response = await fetch(`/api/users/${userId}/courses`);
        return response.json();
    };
```

---

## 🎨 CHARTE GRAPHIQUE (À APPLIQUER PARTOUT)

### Palette de couleurs

| Couleur        | Code HEX | Usage                                           |
|----------------|----------|-------------------------------------------------|
| Bleu turquoise | #37ACD4  | **Dominante** - logo, CTA principaux, headers   |
| Jaune doux     | #FDCB58  | **Accent chaud** - boutons, icônes, survols     |
| Rose corail    | #F78CA0  | **Accent doux** - bannières, icônes secondaires |
| Blanc          | #FFFFFF  | **Fond principal**                              |
| Gris clair     | #F5F5F5  | **Zones neutres**                               |
| Gris foncé     | #333333  | **Textes contrastés**                           |
| Noir           | #000000  | **Textes principaux**                           |

### Style graphique

- Design **flat et lumineux**
- Boutons arrondis (border-radius: 8px)
- Transitions fluides (0.3s ease)
- Dégradés bleus graduels
- Icônes **pédagogiques et bienveillantes**
- Visuels **professionnels mais humains**

### CSS de base

```css
:root {
    --primary: #37ACD4;
    --accent-warm: #FDCB58;
    --accent-soft: #F78CA0;
    --bg-light: #F5F5F5;
    --text-dark: #333333;
    --text-light: #ffffff;
    --border-radius: 8px;
    --transition: 0.3s ease;
}

.button {
    background-color: var(--primary);
    color: var(--text-light);
    border-radius: var(--border-radius);
    padding: 0.75rem 1.5rem;
    transition: background-color var(--transition);
}

.button:hover {
    background-color: #2ba3c7;
}
```

---

## 📋 SPÉCIFICATIONS COMPLÈTES

### Site web vitrine

- **Stack** : React 19.2 + TypeScript 5.9 + Vite 7.2 + React Router 7.12
- **Hébergement** : Clever Cloud (domaine : www.learningpro.fr)
- **Pages** : Accueil, Formations, Services, Boutique, Blog, À propos, Contact
- **Features** :
	- Catalogue formations (recherche, filtres)
	- E-commerce (panier, paiement Stripe sécurisé)
	- Newsletter (Système.io ou équivalent)
	- Blog/actualités
	- Intégration réseaux sociaux
	- Chatbot optionnel
- **Conformité** : RGPD, WCAG 2.1, responsive design
- **Intégrations** : Google Analytics 4, Stripe, CRM, Moodle

### Plateforme LMS (Moodle)

- **Stack** : Moodle (open source) + 1900+ plugins
- **Justification** : Mature, pérenne, 70-80% moins cher qu'une solution custom
- **Fonctionnalités** :
	- Gestion complète des formations
	- Contenus : vidéos, PDF, SCORM, présentations interactives
	- Activités : quizz, évaluations, forums, wikis, travaux en groupe
	- Gamification (points, badges, classements)
	- Classe virtuelle (Big Blue Button/Zoom)
	- IA (assistance apprentissage)
	- Analytics détaillées
- **Intégrations** : Dolibarr ERP, xAPI/LRS, réseaux sociaux

---

## 🔒 SÉCURITÉ ET CONFORMITÉ (OBLIGATOIRE)

### RGPD (Privacy by Design)

- ✅ Consentement explicite et granulaire
- ✅ Registre des traitements
- ✅ Droit d'accès, rectification, effacement
- ✅ Portabilité des données
- ✅ Gestion violations de données (notification 72h)
- ✅ Minimisation des données collectées

### Authentification et sécurité

- **HTTPS/TLS** : Obligatoire
- **JWT** : Tokens pour authentification backend
- **Chiffrement** : AES-256 pour données sensibles
- **Validation** : Côté serveur (stricte)
- **SQL Injection** : Prepared statements
- **XSS** : React échappe automatiquement
- **CSRF** : Tokens sur formulaires

### Variables d'environnement

```env
# JAMAIS commiter de secrets !
# Utiliser .env.example comme modèle

# Préfixe VITE_ pour variables accessibles côté client
VITE_API_BASE_URL=http://localhost:3000
VITE_STRIPE_PUBLIC_KEY=pk_...
VITE_MOODLE_BASE_URL=https://moodle.learningpro.fr

# Côté serveur seulement
STRIPE_SECRET_KEY=sk_...
JWT_SECRET_KEY=...
```

---

## 📚 GIT ET CONTRIBUTIONS

### Branches

**Pattern** : `<type>/<description>`

Types :

- `feature/` – Nouvelles fonctionnalités
- `hotfix/` – Corrections urgentes
- `docs/` – Documentation
- `chore/` – Maintenance

Exemples :

```
feature/add-shopping-cart
hotfix/fix-login-bug
docs/update-frontend-guide
```

### Commits

**Pattern** : `<type>: <description>`

```bash
git commit -m "feat: add shopping cart functionality"
git commit -m "fix(api): handle null response"
git commit -m "docs: update architecture guide"
```

### Pull Requests

- [ ] Tester localement (`npm run dev`)
- [ ] Lancer `npm run lint` sans erreurs
- [ ] Commits logiques et clairs
- [ ] Documentation à jour
- [ ] Pas de `console.log`, `console.error`
- [ ] Pas de secrets commités

---

## 🚀 COMMANDES ESSENTIELLES

```bash
# Installation
npm install
cp .env.example .env

# Développement
npm run dev           # Démarrer le dev server (http://localhost:5173)
npm run lint          # Vérifier le linting

# Production
npm run build         # Build pour production
npm run preview       # Aperçu du build
```

---

## 📞 CONTACTS ET RESSOURCES

| Rôle                   | Personne          | Contact                                |
|------------------------|-------------------|----------------------------------------|
| **Fondatrice**         | Latifa Lhami      | lhamilatifa@gmail.com / 07.66.46.62.19 |
| **Responsable projet** | Christophe Herrou | À définir                              |

### Documentation à consulter

- **Cahier des charges complet** → `doc/project/cahier-des-charges.md` (source de vérité)
- **Index navigation** → `doc/INDEX.md` (point d'entrée)
- **Frontend guide** → `doc/technical/frontend.md` (conventions React)
- **Architecture** → `doc/technical/architecture.md` (vue d'ensemble)
- **Dev setup** → `doc/guides/dev-setup.md` (installation)
- **Workflow** → `doc/guides/dev-workflow.md` (Git, conventions)

---

## ✅ À FAIRE ABSOLUMENT

### Avant chaque commit

- [ ] Code testé localement
- [ ] `npm run lint` sans erreurs
- [ ] Pas de secrets/tokens exposés
- [ ] Pas de `any` en TypeScript
- [ ] Commentaires en français sur code complexe
- [ ] Respect structure projet

### Avant chaque PR

- [ ] Description claire du changement
- [ ] Lien vers l'issue (si applicable)
- [ ] Tests locaux passés
- [ ] Documentation mise à jour

---

## ⚠️ ANTI-PATTERNS INTERDITS

❌ Code spaghetti (pas de structure)
❌ Appels API dispersés dans les composants
❌ Logique métier dans l'UI
❌ Variables d'env en dur
❌ `any` en TypeScript
❌ Pas de tests sur écrans complexes
❌ Duplication de documentation
❌ Docs en plusieurs endroits
❌ Code sans commentaires sur logique complexe
❌ Secrets commités

---

## 🎯 RÉSUMÉ – À RETENIR TOUJOURS

✅ **TypeScript obligatoire** – Zéro `any`
✅ **SRP strict** – API/Services/Components bien séparés
✅ **Docs centralisées** – Tout dans `doc/`
✅ **Source unique** – Cahier des charges référencé, pas dupliqué
✅ **Charte graphique** – Couleurs et style appliqués partout
✅ **RGPD et sécurité** – Privacy by Design
✅ **Conventions Git** – Branches et commits standardisés
✅ **Pas de truc empirique** – Suivre les conventions

---

**MISE À JOUR** : 26 janvier 2026
**VERSION** : 2.0 (Exhaustive, toujours prise en compte)
**VALIDE JUSQU'À** : Mise en ligne juin 2026 (puis révision)
