# 🔌 Backend – Guide d'implémentation de l'endpoint Contact

> Guide complet pour implémenter l'endpoint `/api/contact` côté serveur.

---

## 🎯 Résumé

L'endpoint `POST /api/contact` reçoit les données du formulaire, les valide, les stocke, et envoie des emails de confirmation.

---

## 📋 Endpoint

```
POST /api/contact
Content-Type: application/json
```

### Requête
```json
{
  "firstName": "string (2-255 chars)",
  "lastName": "string (2-255 chars)",
  "email": "string (valid email)",
  "phone": "string (optional, 10+ chars)",
  "subject": "string (5-255 chars)",
  "message": "string (10+ chars)",
  "acceptTerms": true
}
```

### Réponse (200 OK)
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
    "message": "...",
    "acceptTerms": true
  }
}
```

### Réponse (400 Bad Request)
```json
{
  "success": false,
  "message": "Erreur de validation",
  "errors": {
    "email": "L'email n'est pas valide",
    "subject": "Le sujet doit contenir au moins 5 caractères"
  }
}
```

---

## 🛠️ Stack recommandée

### Option 1 : Node.js/Express (Rapide)
```bash
npm install express express-validator nodemailer dotenv
```

### Option 2 : Python/Flask
```bash
pip install flask flask-restful sqlalchemy flask-mail
```

### Option 3 : Autre (Django, Rust, Go...)
Adapter les validations et schéma selon votre stack

---

## 📊 Schéma Base de Données

### MongoDB (Mongoose)
```javascript
const contactRequestSchema = new Schema({
  firstName: { type: String, required: true, minlength: 2 },
  lastName: { type: String, required: true, minlength: 2 },
  email: { type: String, required: true, lowercase: true },
  phone: String,
  subject: { type: String, required: true, minlength: 5 },
  message: { type: String, required: true, minlength: 10 },
  acceptTerms: { type: Boolean, required: true },
  status: { type: String, enum: ['pending', 'read', 'resolved'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
```

### PostgreSQL (SQL)
```sql
CREATE TABLE contact_requests (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  accept_terms BOOLEAN NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📝 Variables d'environnement

```env
# Serveur
PORT=3000
NODE_ENV=production
API_URL=https://api.learningpro.fr

# Base de données
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
# OU
DATABASE_URL=postgresql://user:pass@host:5432/db

# Email
EMAIL_SERVICE=gmail
EMAIL_USER=contact@learningpro.fr
EMAIL_PASS=app-specific-password
CONTACT_TEAM_EMAIL=team@learningpro.fr

# Sécurité
CORS_ORIGIN=https://www.learningpro.fr,https://learningpro.fr
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=5
```

---

## ✅ Checklist d'implémentation

- [ ] Schéma base de données créé
- [ ] Endpoint `/api/contact` implémenté
- [ ] Validation côté serveur complète
- [ ] Service email configuré
- [ ] CORS correctement configuré
- [ ] Rate limiting activé
- [ ] Logs structurés en place
- [ ] Tests unitaires écrits
- [ ] Tests d'intégration validés
- [ ] Gestion d'erreurs robuste
- [ ] HTTPS/TLS en production
- [ ] Monitoring et alertes activés

---

## 🧪 Exemple de test

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "subject": "Test",
    "message": "Ceci est un test",
    "acceptTerms": true
  }'
```

---

## 📚 Ressources

- **Validation** : `src/services/contact-service.ts` (frontend)
- **Types** : `src/types/contact.ts`
- **Frontend** : `doc/guides/contact-page-guide.md`
- **Sécurité** : `doc/technical/security.md`

---

**Voir** : `contact-endpoint.example.ts` pour un exemple complet de code backend (Node.js/Express).

**À supprimer quand le backend est en place.**
