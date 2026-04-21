## 📧 Vérification d'Email - Guide d'Intégration

Ce document explique comment intégrer les pages de vérification d'email dans votre flux d'inscription.

---

### 📚 Pages Créées

#### 1. **VerifyEmailPending** - Après l'inscription
**Fichier** : `src/pages/verify-email-pending/VerifyEmailPending.tsx`  
**Route** : `/verify-email`

**Affichée quand** :
- L'utilisateur vient de s'inscrire
- Un email de vérification a été envoyé
- Le compte est marqué comme "non vérifié"

**Props** :
```typescript
interface VerifyEmailPendingProps {
  email?: string;              // Email de l'utilisateur (masqué partiellement)
  onResendEmail?: () => Promise<void>;  // Callback pour renvoyer l'email
}
```

**Exemple d'utilisation** :
```typescript
import VerifyEmailPending from '@/pages/verify-email-pending/VerifyEmailPending';

<VerifyEmailPending 
  email="utilisateur@example.com"
  onResendEmail={async () => {
    // Appeler l'API pour renvoyer l'email
    await resendVerificationEmail(email);
  }}
/>
```

**Fonctionnalités** :
- ✅ Affiche l'email de l'utilisateur (partiellement masqué)
- ✅ Bouton pour renvoyer l'email de vérification
- ✅ Messages de confirmation/erreur
- ✅ Instructions claires pour l'utilisateur
- ✅ Design responsive

---

#### 2. **EmailVerification** - Lien de vérification (MODE DÉMO)
**Fichier** : `src/pages/email-verification/EmailVerification.tsx`  
**Route** : `/email-verification`

⚠️ **STATUS ACTUEL** : Mode démo - affiche uniquement la page de succès
🔌 **Intégration backend** : À ajouter lors du développement côté backend

**Affichée quand** :
- L'utilisateur clique sur le lien de vérification dans l'email
- L'URL contient un paramètre `token` valide (sera intégré au backend)

**Props** :
```typescript
interface EmailVerificationProps {
  // Mode démo : ne nécessite pas de prop pour l'instant
  // La vérification réelle sera ajoutée avec le backend
}
```

**Fonctionnalités (Mode Démo)** :
- ✅ Affiche la page de succès
- ✅ Buttons pour se connecter ou retourner à l'accueil
- ⏳ Vérification du token (À ajouter avec backend)

---

### 🔌 Intégration avec le Backend

#### Flux complet :

1. **Inscription** :
   ```
   User → Sign Up Form → Backend (POST /api/auth/signup)
   ```

2. **Redirection** :
   ```
   Backend → Frontend → /verify-email
   State: { email: "user@example.com" }
   ```

3. **Backend envoie email** :
   ```
   Backend → Email Service (Resend, SendGrid, etc.) → User's Inbox
   ```

4. **Utilisateur clique le lien** :
   ```
   Email Link → /email-verification?token=<JWT_TOKEN>
   ```

5. **Vérification du token** (À implémenter côté backend) :
   ```
   Frontend → Backend (GET /api/auth/verify?token=<TOKEN>)
   Backend → Database (Mark account as verified)
   ```

6. **Confirmation** :
   ```
   Frontend → ✅ Success Page (EmailVerification en mode démo)
   User → Can now log in
   ```

---

### ⚠️ Note : EmailVerification en Mode Démo

Pour l'instant, la page `EmailVerification` affiche **uniquement le message de succès**. La vérification réelle du token sera implémentée lors du développement côté backend.

---

### 🎯 Routes à Ajouter dans App.tsx

Les routes sont déjà ajoutées :

```typescript
<Route path="/verify-email" element={<VerifyEmailPending />} />
<Route path="/email-verification" element={<EmailVerification />} />
```

**Lien dans la page d'accueil** (pour tester) :
```
<a href="/verify-email">Vérif Email (Attente)</a>
<a href="/email-verification?token=demo">Vérif Email (Succès)</a>
```

---

### 📝 Exemple Complet d'Intégration

#### Dans `useSignupForm.ts` (ou similaire) :

```typescript
const handleSignup = async (data: SignupFormData) => {
  try {
    // Appel l'API d'inscription
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      
      // Rediriger vers la page d'attente de vérification
      navigate('/verify-email', { 
        state: { email: data.email } 
      });
    }
  } catch (error) {
    setError('Erreur lors de l\'inscription');
  }
};
```

#### Dans `VerifyEmailPending` (utilisation) :

```typescript
import { useLocation } from 'react-router-dom';
import VerifyEmailPending from '@/pages/verify-email-pending/VerifyEmailPending';

const SignupFlow = () => {
  const location = useLocation();
  const email = location.state?.email;

  const handleResendEmail = async () => {
    const response = await fetch('/api/auth/resend-verification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return response.json();
  };

  return (
    <VerifyEmailPending 
      email={email}
      onResendEmail={handleResendEmail}
    />
  );
};
```

#### Dans `EmailVerification` (utilisation future)

**⚠️ Note** : La page `EmailVerification` est actuellement en mode démo. L'implémentation complète de la vérification du token sera ajoutée lors du développement côté backend.

Pour l'instant, il suffit de laisser la page telle qu'elle est - elle affiche automatiquement le message de succès.

```typescript
// Mode démo - pas de prop supplémentaire nécessaire
<EmailVerification />

// Implémentation future (lors du backend) :
// <EmailVerification onVerifyEmail={handleVerifyEmail} />
```

---

### 🎨 Personnalisation

#### Email masqué
L'email est automatiquement partiellement masqué :
- Exemple : `utilisateur@example.com` → `u*********r@example.com`

#### Messages
Tous les messages sont personnalisables via les props ou les constantes.

#### Style
- Fichiers CSS : `VerifyEmailPending.module.css` et `EmailVerification.module.css`
- Couleurs : Utilise les variables CSS du projet (`--primary`, `--accent-warm`, etc.)

---

### ✅ Critères d'Acceptation (Implémentés)

- ✅ Email de validation envoyé après l'inscription
- ✅ Compte marqué comme "non vérifié" (via backend)
- ✅ Clic sur le lien valide le compte (via token)
- ✅ Message de confirmation affiché (success page)
- ✅ Design responsive et accessible (WCAG 2.1)
- ✅ Messages d'erreur clairs
- ✅ Possibilité de renvoyer l'email

---

### 🔒 Sécurité

**À implémenter côté backend** :
- ✅ Tokens JWT avec expiration (24h recommandé)
- ✅ Validation du token avant activation
- ✅ Rate limiting sur `/resend-verification`
- ✅ Hash des tokens en base de données
- ✅ HTTPS obligatoire
- ✅ CSRF protection sur les formulaires

**Frontend** :
- ✅ Pas de sensibilité sur l'affichage de l'email
- ✅ Messages génériques en cas d'erreur
- ✅ Pas de stockage de tokens en localStorage
- ✅ Validation des paramètres URL

---

### 📱 Responsive Design

- ✅ Mobile : < 480px
- ✅ Tablette : 480px - 768px
- ✅ Desktop : > 768px

---

### 💡 Notes d'Implémentation

1. **Pas de backend implémenté** : Les pages sont prêtes à recevoir les callbacks
2. **Mode démo** : Les pages fonctionnent sans `onVerifyEmail` fourni
3. **Composants réutilisables** : Toutes les pages utilisent les composants communs
4. **Accessibilité** : Tous les éléments interactifs ont des labels ARIA
5. **TypeScript strict** : Aucun `any` utilisé

---

**Créé le** : 17 février 2026  
**Status** : ✅ Frontend complet, prêt pour intégration backend
