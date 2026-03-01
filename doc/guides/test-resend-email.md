# 🧪 Test - Resend Email (Vérification d'email)

Guide pour tester la fonctionnalité de renvoi d'email de vérification.

## 📋 Prérequis

- Serveur dev lancé (`npm run dev`)
- Point d'accès à l'API de resend email configuré
- Navigateur avec DevTools

## 🧪 Scénarios de Test

### Scénario 1 : Affichage de la page VerifyEmailPending

1. Accédez à : `http://localhost:5173/verify-email-test`
2. Vous devriez être redirigé automatiquement vers `/verify-email`
3. **Attendu** :
   - Email masqué affichage (`t***@example.com`)
   - Bouton "Renvoyer l'email" actif
   - Message d'instruction visible

### Scénario 2 : Renvoi d'email (succès)

1. Cliquez sur le bouton "Renvoyer l'email"
2. **Attendu** :
   - Bouton affiche "Envoi en cours..."
   - Bouton désactivé pendant l'envoi
   - Message de succès après 3-5 secondes
   - Message disparaît après 5 secondes

### Scénario 3 : Erreur resend email

1. Si l'API renvoie une erreur
2. **Attendu** :
   - Message d'erreur affiché
   - Bouton redevient actif

### Scénario 4 : Récupération email depuis state

Via localStorage (simulation d'inscription) :

```javascript
// Dans la console
localStorage.setItem('lastSignupEmail', 'user@domain.com');
// Puis accédez à http://localhost:5173/verify-email
```

## 🔌 Points de vérification API

- [ ] L'API resend email est appelée correctement
- [ ] Le state de chargement du bouton est géré
- [ ] Les erreurs sont affichées à l'utilisateur
- [ ] L'email n'est pas envoyé plusieurs fois

## 📊 Checklist

- [ ] Email masqué correctement
- [ ] Bouton resend fonctionne
- [ ] État de chargement visible
- [ ] Messages de succès/erreur affichés
- [ ] Pas de console errors
- [ ] Pas de warnings TypeScript

## 🔗 Liens relatifs

- Page de test : `http://localhost:5173/verify-email-test`
- Page vérif email : `http://localhost:5173/verify-email`
- API resend : voir `api/email-resend-verification-implementation.md`

---

**Mis à jour** : 17 février 2026
