# 📂 Structure des APIs - Séparation des responsabilités

## Architecture

### ✅ Règle : **Une API par domaine**

```
src/api/
├── contact-api.ts        ← Formulaire de contact
├── auth-api.ts          ← Authentification & Email
└── autres-api.ts        ← À créer selon besoin
```

---

## Domaines actuels

### 1️⃣ **contact-api.ts** - Formulaire de contact
```typescript
// Fonction : submitContactForm()
// Endpoint : POST /api/contact
// Données : Email, nom, message, etc.
// Usage : Page Contact uniquement
```

### 2️⃣ **auth-api.ts** - Authentification & Vérification email
```typescript
// Fonction : resendVerificationEmail()
// Endpoint : POST /api/auth/resend-verification
// Données : Email
// Usage : Page VerifyEmailPending
```

---

## À ajouter plus tard

```typescript
// auth-api.ts (à compléter)
export const signup = async (data) => { ... }           // POST /api/auth/signup
export const login = async (email, password) => { ... } // POST /api/auth/login
export const verifyEmail = async (token) => { ... }     // POST /api/auth/verify

// courses-api.ts (futur)
export const getCourses = async () => { ... }           // GET /api/courses
export const getCourseById = async (id) => { ... }      // GET /api/courses/{id}

// shop-api.ts (futur)
export const getProducts = async () => { ... }          // GET /api/products
export const createOrder = async (data) => { ... }      // POST /api/orders
```

---

## ✅ Imports actuels

### ✅ useVerifyEmail.ts
```typescript
import { resendVerificationEmail } from '../api/auth-api';
```

### ✅ Composants
```typescript
// VerifyEmailPending utilise le hook useVerifyEmail
// qui appelle resendVerificationEmail depuis auth-api
```

---

## 🎯 Avantages

| Aspect | Bénéfice |
|--------|----------|
| **Maintenabilité** | Facile de trouver où chaque API est utilisée |
| **Scalabilité** | Ajouter des endpoints : créer un nouveau fichier |
| **Réutilisabilité** | Même API utilisable par plusieurs composants |
| **Testabilité** | Mocker une seule API sans toucher aux autres |

---

**Date** : 14 février 2026


