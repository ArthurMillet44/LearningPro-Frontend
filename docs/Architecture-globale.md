---
title: Architecture globale
---
# Architecture LearningPro

## Vue d'ensemble du système

```mermaid
graph LR
    subgraph Front ["Frontend: React 19 · Vite 7 · React Router 7"]
        UI[Pages et composants]
        Auth[AuthProvider / TokenRefreshProvider]
    end

    subgraph Back ["Backend: Express 5 · Node.js 22 · TypeScript"]
        API[REST API /api/*]
        Middleware[authenticateToken / requireAdmin]
        Cron[Cron: filet de sécurité toutes les heures]
    end

    subgraph DB ["MySQL 8"]
        T1[(users)]
        T2[(refresh_tokens)]
        T3[(courses)]
        T4[(transactions)]
        T5[(animations)]
    end

    subgraph Ext ["Services externes"]
        Moodle[Moodle LMS]
        Stripe[Stripe]
        Email[SMTP / Resend]
    end

    Front -->|HTTP + JWT Bearer| Back
    Back -->|Requêtes SQL| DB
    Back -->|API REST| Moodle
    Moodle -->|"Webhooks<br/>événements cours"| Back
    Cron -.->|Sync de rattrapage| Moodle
    Back -->|Webhooks + API| Stripe
    Back -->|Envoi emails| Email
```

---

## Flux d'authentification

Access token (15 min) stocké en mémoire côté frontend, refresh token (2h) en cookie httpOnly. Chaque refresh révoque l'ancien token et en crée un nouveau (rotation). Le `TokenRefreshProvider` intercepte automatiquement les 401 et relance la requête après refresh.

```mermaid
sequenceDiagram
    participant F as Frontend
    participant B as Backend
    participant DB as MySQL

    F->>B: POST /api/auth/login (email, password)
    B->>DB: Vérifie email + bcrypt
    B->>DB: INSERT refresh_token (2h)
    B-->>F: { accessToken 15min } + cookie refresh_token httpOnly

    Note over F,B: Après expiration de l'access token (401)

    F->>B: POST /api/auth/refresh (cookie automatique)
    B->>DB: Vérifie refresh_token, révoque l'ancien
    B->>DB: INSERT nouveau refresh_token
    B-->>F: nouveau accessToken + nouveau cookie

    Note over F,B: Déconnexion

    F->>B: POST /api/auth/logout
    B->>DB: Révoque refresh_token
    B-->>F: 200 + suppression cookie
```

---

## Flux SSO Moodle

Le backend joue le rôle de serveur OAuth 2.0. Moodle demande une autorisation au backend, qui vérifie le JWT de l'utilisateur connecté et lui donne accès à Moodle sans nouvelle authentification.

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant M as Moodle
    participant B as Backend
    participant DB as MySQL

    U->>M: Clique "Accéder à Moodle"
    M->>B: GET /api/oauth/authorize?client_id&redirect_uri&state
    B->>B: Vérifie JWT de l'utilisateur
    B->>DB: INSERT oauth_auth_code (valide 5 min)
    B-->>M: Redirect vers redirect_uri?code=AUTH_CODE&state=...

    M->>B: POST /api/oauth/token (code + client_secret)
    B->>DB: Vérifie code, INSERT oauth_access_token (1h)
    B-->>M: { access_token, token_type: "Bearer" }

    M->>B: GET /api/oauth/userinfo (Bearer token)
    B-->>M: Profil OpenID Connect (sub, email, name)

    M->>U: Session Moodle ouverte
```

---

## Flux paiement Stripe

Le traitement post-paiement est entièrement asynchrone via webhook signé HMAC-SHA256. Le frontend crée la session et redirige vers Stripe. Tout ce qui suit (création compte Moodle, inscription au cours, mise à jour du statut) se passe en arrière-plan.

```mermaid
sequenceDiagram
    participant F as Frontend
    participant B as Backend
    participant S as Stripe
    participant M as Moodle
    participant DB as MySQL

    F->>B: POST /api/payments/create-checkout-session (JWT)
    B->>S: Crée session Stripe avec moodleCourseId en metadata
    B->>DB: INSERT transaction (status: in_treatment)
    B-->>F: { url: page checkout Stripe }

    F->>S: Utilisateur paie

    S->>B: POST /api/webhook/stripe (signature HMAC-SHA256)

    alt Moodle disponible
        B->>M: Crée compte Moodle si l'utilisateur n'en a pas encore
        alt Cours valide dans Moodle
            B->>M: Inscrit l'utilisateur au cours
            B->>DB: UPDATE status → succeed
        else Cours introuvable dans Moodle
            B->>DB: UPDATE status → user_course_affectation_failed
        end
    else Moodle indisponible
        B->>DB: UPDATE status → moodle_user_creation_failed
    end

    B-->>S: 200 OK
```

### Statuts de transaction

| Statut | Signification |
|--------|---------------|
| `in_treatment` | Session Stripe créée, paiement en attente |
| `succeed` | Paiement reçu, compte Moodle créé, utilisateur inscrit au cours |
| `payment_failed` | Échec côté Stripe |
| `moodle_user_creation_failed` | Paiement reçu mais Moodle injoignable -\> inscription à relancer manuellement |
| `user_course_affectation_failed` | Compte Moodle créé mais cours introuvable -\> vérifier l'ID Moodle du cours en base |

