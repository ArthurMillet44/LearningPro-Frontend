# 🌐 Frontend – React + TypeScript

Stack, structure et conventions pour le site web.

## Stack technique

- **Framework** : React 19.2.0
- **Langage** : TypeScript 5.9.3
- **Build tool** : Vite 7.2.4
- **Routing** : React Router 7.12.0
- **Styling** : CSS Modules + CSS global
- **Linting** : ESLint 9.39.1

## Structure des dossiers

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

## Conventions

### Nommage
- **Composants** : PascalCase (ex: `MyComponent.tsx`)
- **Fichiers/dossiers** : kebab-case (ex: `my-component/`)
- **Variables/fonctions** : camelCase (ex: `getUserFormations()`)

### Structure d'un composant
```typescript
// MyComponent.tsx
import { FC } from 'react';
import styles from './MyComponent.module.css';

interface Props {
  title: string;
  onClick?: () => void;
}

/**
 * Composant réutilisable pour afficher un titre
 */
const MyComponent: FC<Props> = ({ title, onClick }) => {
  return <h1 className={styles.title}>{title}</h1>;
};

export default MyComponent;
```

### Séparation API/Services/Components
```typescript
// ✅ BON : Logique métier externalisée

// api/courses-api.ts
export const getCourses = () => fetch('/api/courses').then(r => r.json());

// services/course-service.ts
export const getAvailableCourses = async () => {
  const courses = await getCourses();
  return courses.filter(c => c.available);
};

// hooks/useCourses.ts
export const useCourses = () => {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    getAvailableCourses().then(setCourses);
  }, []);
  return courses;
};

// components/CourseList.tsx
const CourseList = () => {
  const courses = useCourses();
  return <div>{courses.map(c => <p>{c.title}</p>)}</div>;
};
```

## Charte graphique appliquée au code

```css
/* style/variables.css */
:root {
  --primary: #37ACD4;      /* Bleu turquoise */
  --accent-warm: #FDCB58;  /* Jaune doux */
  --accent-soft: #F78CA0;  /* Rose corail */
  --bg-light: #F5F5F5;     /* Gris clair */
  --text-dark: #333333;    /* Gris foncé */
}
```

## Importations et modules

```typescript
// ✅ Préférer les imports nommés
import { useState, useEffect } from 'react';

// ❌ Éviter les imports par défaut
import React from 'react'; // Inutile en React 17+
```

## TypeScript

```typescript
// ✅ Toujours typer
interface User {
  id: string;
  name: string;
  email: string;
}

const getUser = async (id: string): Promise<User> => {
  // ...
};

// ❌ Éviter any
const data: any = fetchData(); // ❌
```
---