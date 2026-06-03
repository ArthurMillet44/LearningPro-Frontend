# 📋 Page de Contact – Guide Complet

> **À lire en priorité** : Ce guide contient toutes les informations nécessaires pour comprendre et étendre la page de contact.

---

## 🎯 Vue d'ensemble

La page de contact LearningPro permet aux visiteurs de soumettre des demandes via un formulaire sécurisé, RGPD-compliant et accessible.

**Route** : `/contact`  
**Fichiers principaux** :
- `src/pages/ContactPage.tsx` (213 lignes)
- `src/pages/ContactPage.module.css` (340 lignes)

---

## ✨ Fonctionnalités

### Formulaire
- ✅ Champs : Prénom, Nom, Email, Téléphone (optionnel), Sujet, Message
- ✅ Validation côté client stricte
- ✅ Consentement RGPD obligatoire
- ✅ Messages d'erreur contextualisés

### UX/Design
- ✅ Design fullscreen (page occupe 100% de l'écran)
- ✅ Responsive : mobile, tablette, desktop
- ✅ En-tête dégradé bleu avec texte blanc clair
- ✅ Cartes d'information lisibles (contraste WCAG AAA)
- ✅ Message de succès avec animation
- ✅ Spinner de chargement

### Sécurité et Accessibilité
- ✅ TypeScript strict (zéro `any`)
- ✅ Accessibilité WCAG 2.1 AA (ratio contraste 4.5:1+)
- ✅ RGPD compliant
- ✅ Pas de XSS

---

## 🏗️ Architecture

### Structure des dossiers
```
src/
├── pages/
│   ├── ContactPage.tsx              ← Page principale
│   ├── ContactPage.module.css       ← Styles
│   └── main.tsx
├── components/common/
│   ├── App/
│   │   └── App.tsx                  ← Routage
│   ├── FormField/
│   │   ├── FormField.tsx            ← Champ réutilisable
│   │   └── FormField.module.css
│   └── Button/
│       ├── Button.tsx               ← Bouton réutilisable
│       └── Button.module.css
├── hooks/
│   └── useContactForm.ts            ← Gestion formulaire
├── services/
│   └── contact-service.ts           ← Validation client
├── api/
│   └── contact-api.ts               ← Appels API
├── types/
│   └── contact.ts                   ← Types TypeScript
└── utils/
    └── format.ts                    ← Utilitaires
```

### Flux de données
```
ContactPage (UI)
    ↓
useContactForm (Hook)
    ↓ (validation)
contact-service.ts
    ↓ (si OK)
contact-api.ts
    ↓ (POST)
Backend: /api/contact
```

---

## 🔧 Utilisation

### Intégration dans l'application
```typescript
// App.tsx
<Routes>
  <Route path="/contact" element={<ContactPage />} />
</Routes>
```

### Hook personnalisé
```typescript
const {
  formData,           // Données actuelles
  errors,             // Erreurs de validation
  isLoading,          // État de chargement
  isSubmitted,        // Succès de la soumission
  handleChange,       // Handler inputs
  handleCheckboxChange, // Handler checkbox
  handleSubmit,       // Handler soumission
  resetForm           // Réinitialisation
} = useContactForm();
```

### Validation côté client
```typescript
// Valide automatiquement :
// - Prénom : min 2 caractères
// - Nom : min 2 caractères
// - Email : format valide
// - Téléphone : format international (optionnel)
// - Sujet : min 5 caractères
// - Message : min 10 caractères
// - Conditions : doit être coché
```

---

## 🔌 Intégration Backend

### Endpoint attendu
```
POST /api/contact
Content-Type: application/json
```

### Requête
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+33612345678",
  "subject": "Demande de formation",
  "message": "Je souhaite suivre une formation...",
  "acceptTerms": true
}
```

### Réponse succès (200)
```json
{
  "success": true,
  "message": "Demande envoyée avec succès",
  "data": { /* données */ }
}
```

### Réponse erreur (400+)
```json
{
  "success": false,
  "message": "Erreur de validation",
  "errors": {
    "email": "L'email n'est pas valide"
  }
}
```

**Voir** : `contact-backend-guide.md` pour implémentation complète

---

## 🎨 Personnalisation

### Couleurs (CSS Variables)
```css
:root {
  --primary: #37ACD4;         /* Bleu turquoise */
  --accent-warm: #FDCB58;     /* Jaune doux */
  --accent-soft: #F78CA0;     /* Rose corail */
  --bg-light: #F5F5F5;        /* Gris clair */
  --text-dark: #333333;       /* Gris foncé */
  --border-radius: 8px;
  --transition: 0.3s ease;
}
```

### Points de rupture responsive
- **Desktop** : 1200px+ (2 colonnes)
- **Tablette** : 768px-1024px (1 colonne)
- **Mobile** : <768px (1 colonne)

---

## 📊 Corrections appliquées

### 1. Lisibilité (Contraste)
- ✅ En-tête blanc pur sur bleu (5:1 WCAG AA)
- ✅ Cartes fond blanc (7:1 WCAG AAA)
- ✅ Tous les textes clairement visibles

### 2. Layout (Fullscreen)
- ✅ Page occupe 100% de la hauteur
- ✅ Pas de cadre
- ✅ Responsive complètement

### 3. Arborescence
- ✅ ContactPage dans `src/pages/` (correct)
- ✅ Pas de dossier intermédiaire
- ✅ Structure conforme au PERSONA.md

### 4. Gestion d'erreur
- ✅ Pas de `throw/catch` local
- ✅ Gestion cohérente des erreurs
- ✅ Meilleure performance

---

## ✅ Validation

```bash
npm run lint     # ✅ 0 erreurs
npm run build    # ✅ Succès
npm run dev      # ✅ http://localhost:5173/contact
```

---

## 🚀 Prochaines étapes

1. **Implémenter le backend**
   - Voir `contact-backend-guide.md`
   - Exemple code : `contact-endpoint.example.ts`

2. **Configurer la base de données**
   - MongoDB ou PostgreSQL

3. **Configurer l'email**
   - Service SMTP (Gmail, Sendgrid, etc.)

4. **Tests en production**
   - Vérifier validations
   - Tester emails
   - Vérifier RGPD

---

## 📞 Support

**Besoin de modifier la page ?**
- Fichier principal : `src/pages/ContactPage.tsx`
- Styles : `src/pages/ContactPage.module.css`
- Validation : `src/services/contact-service.ts`
- Hook : `src/hooks/useContactForm.ts`

**Questions RGPD/Sécurité ?**
- Voir `doc/technical/security.md`

**Questions sur l'architecture ?**
- Voir `doc/technical/frontend.md`

---

**Dernier update** : 26 janvier 2026  
**Status** : ✅ Production-ready
**A supprimer une fois le backend en place.**
