# 📋 Page de Contact – Documentation

## Vue d'ensemble

La page de contact permet aux visiteurs et utilisateurs connectés de soumettre une demande de contact via un formulaire structuré. Cette page est conforme à la charte graphique LearningPro et respecte les standards RGPD.

## 🎯 Fonctionnalités

✅ **Formulaire complet**
- Prénom, nom, email, téléphone (optionnel)
- Sujet et message détaillé
- Case d'acceptation des conditions RGPD

✅ **Validation robuste**
- Validation côté client (format email, longueur min/max)
- Messages d'erreur contextualisés
- Effacement des erreurs lors de la modification

✅ **UX optimisée**
- Indicateur de chargement pendant la soumission
- Message de succès avec confirmation
- Design responsive (mobile, tablette, desktop)
- Accessibilité WCAG 2.1

✅ **RGPD compliant**
- Consentement explicite requis
- Lien vers la politique de confidentialité
- Traitement sécurisé des données

## 📁 Structure des fichiers

```
src/
├── pages/
│   ├── ContactPage.tsx                 # Page principale
│   └── ContactPage.module.css          # Styles page
├── components/
│   └── common/
│       ├── FormField/
│       │   ├── FormField.tsx           # Composant champ de formulaire
│       │   └── FormField.module.css    # Styles du champ
│       └── Button/
│           ├── Button.tsx              # Composant bouton
│           └── Button.module.css       # Styles du bouton
├── hooks/
│   └── useContactForm.ts               # Hook gestion formulaire
├── services/
│   └── contact-service.ts              # Validation formulaire
├── api/
│   └── contact-api.ts                  # Appels API
├── types/
│   └── contact.ts                      # Types TypeScript
└── utils/
    └── format.ts                       # Utilitaires formatage
```

## 🔧 Utilisation

### 1. Route d'accès
La page de contact est accessible via la route `/contact`

```tsx
// Dans App.tsx
<Route path="/contact" element={<ContactPage />} />
```

### 2. Hook personnalisé
Le hook `useContactForm` gère tout l'état du formulaire :

```tsx
const {
  formData,           // Données actuelles du formulaire
  errors,             // Erreurs de validation
  isLoading,          // État de chargement
  isSubmitted,        // Succès de la soumission
  handleChange,       // Handler pour inputs text/textarea
  handleCheckboxChange, // Handler pour checkboxes
  handleSubmit,       // Handler soumission formulaire
  resetForm           // Réinitialiser le formulaire
} = useContactForm();
```

### 3. Composants réutilisables

#### FormField
Champ de texte/textarea réutilisable avec validation

```tsx
<FormField
  label="Email"
  name="email"
  type="email"
  placeholder="email@example.com"
  value={formData.email}
  onChange={handleChange}
  error={errors.email}
  required
/>
```

#### Button
Bouton avec états et variantes

```tsx
<Button 
  type="submit" 
  variant="primary"
  size="large"
  isLoading={isLoading}
>
  Envoyer votre demande
</Button>
```

## ✔️ Validation

### Règles validées côté client

| Champ | Règles |
|-------|--------|
| **Prénom** | Min 2 caractères, obligatoire |
| **Nom** | Min 2 caractères, obligatoire |
| **Email** | Format valide, obligatoire |
| **Téléphone** | Format international (optionnel) |
| **Sujet** | Min 5 caractères, obligatoire |
| **Message** | Min 10 caractères, obligatoire |
| **Conditions** | Doit être coché, obligatoire |

### Validation côté serveur
Les données doivent être validées à nouveau côté serveur via l'endpoint `/api/contact`

## 🔌 Intégration API

### Endpoint attendu
```
POST /api/contact
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+33612345678",
  "subject": "Demande de formation",
  "message": "Je souhaite...",
  "acceptTerms": true
}
```

### Réponse succès (200 OK)
```json
{
  "success": true,
  "message": "Demande envoyée avec succès",
  "data": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+33612345678",
    "subject": "Demande de formation",
    "message": "Je souhaite...",
    "acceptTerms": true
  }
}
```

### Réponse erreur (400 Bad Request)
```json
{
  "success": false,
  "message": "Erreur de validation",
  "errors": {
    "email": "L'email n'est pas valide"
  }
}
```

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

### Layout responsive
- **Desktop** : 2 colonnes (formulaire + infos)
- **Tablette** : 1 colonne avec conteneurs réarrangés
- **Mobile** : 1 colonne, formulaire pleine largeur

## 📱 Accessibilité

✅ **WCAG 2.1 Niveau AA**
- Labels associés aux inputs (`for` attribute)
- Messages d'erreur liés aux champs
- Ratio de contraste 4.5:1 minimum
- Focus visible sur les éléments interactifs
- Balises sémantiques (`<form>`, `<fieldset>`, `<label>`)

## 🧪 Tests

### À tester
1. **Validation** : Soumettre sans remplir les champs
2. **Format email** : Tester format invalide
3. **Téléphone** : Tester format international
4. **Responsive** : Tester sur mobile, tablette, desktop
5. **Accessibilité** : Naviguer au clavier seul
6. **Soumission** : Vérifier appel API `/api/contact`
7. **Message succès** : Vérifier disparition après 5s

## 🔐 Sécurité

✅ **Mesures appliquées**
- Validation stricte des données
- Pas de `eval()` ou `dangerouslySetInnerHTML`
- Sanitization des inputs côté serveur (obligatoire)
- HTTPS/TLS obligatoire en production
- Consentement RGPD explicite

## 🚀 Déploiement

Avant mise en production :

- [ ] Endpoint `/api/contact` implémenté et testé
- [ ] Validation serveur complète
- [ ] Email de notification configuré
- [ ] Variables d'environnement mises à jour (`.env`)
- [ ] HTTPS activé
- [ ] RGPD/mentions légales liées
- [ ] Tests de bout en bout validés

## 📞 Données stockées

Conformément à la politique RGPD :

- **Durée de rétention** : À définir (suggestions : 30j, 1 an, etc.)
- **Données collectées** : Prénom, nom, email, téléphone, sujet, message
- **Traitement** : Réponse demandes, CRM, analytics
- **Droits utilisateur** : Accès, rectification, suppression, portabilité
- **Contact DPO** : À définir

## 📚 Ressources

- **Cahier des charges** : `doc/project/cahier-des-charges.md`
- **Charte graphique** : `doc/design/branding.md`
- **Architecture frontend** : `doc/technical/frontend.md`
- **Sécurité RGPD** : `doc/technical/security.md`
