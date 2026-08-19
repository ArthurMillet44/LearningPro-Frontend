---
title: Mesures de performances
---
# KPIs - Mesures de performance

## Conditions de mesure

Audits réalisés avec **Lighthouse (Chrome DevTools)** en mode **Desktop**.

Deux séries de mesures ont été effectuées :

- **Mode développement** (`npm run dev`)
- **Mode production** (`npm run build`)

---

## Scores Lighthouse - Production

| Métrique | Cible | Accueil | Boutique | Détail formation |
|----------|-------|---------|----------|------------------|
| Performance | ≥ 75 | 99 | 99 | 98 |
| Accessibility | ≥ 90 | 100 | 100 | 100 |
| Best Practices | ≥ 90 | 100 | 100 | 100 |
| SEO | ≥ 90 | 100 | 100 | 100 |

Toutes les cibles sont atteintes en production.

---

## Scores Lighthouse - Développement (référence)

Mesures réalisées en mode développement pour comparaison. Les écarts de performance s'expliquent par la taille du bundle non optimisé.

| Métrique | Accueil | Boutique | Détail formation |
|----------|---------|----------|------------------|
| Performance | 63 | 63 | 63 |
| Accessibility | 98 | 98 | 100 |
| Best Practices | 100 | 100 | 100 |
| SEO | 92 | 92 | 91 |

---

## Métriques Core Web Vitals - Développement

| Métrique | Cible | Accueil | Boutique | Détail formation |
|----------|-------|---------|----------|------------------|
| First Contentful Paint (FCP) | \< 1.8 s | 2.6 s | 2.6 s | 2.3 s |
| Largest Contentful Paint (LCP) | \< 2.5 s | 4.5 s | 4.5 s | 4.5 s |
| Total Blocking Time (TBT) | \< 200 ms | 10 ms | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | \< 0.1 | 0.005 | 0.026 | 0.076 |
| Speed Index | \< 3.4 s | 2.6 s | 2.6 s | 2.5 s |

---

## Temps de build et déploiement CI/CD

### Frontend

| Étape | Durée |
|-------|-------|
| Lint | 24 s |
| Build | 33 s |
| Déploiement Clever Cloud | 1 min 47 s |

### Backend

| Étape | Durée |
|-------|-------|
| Lint | 29 s |
| Build | 37 s |
| Tests | 44 s |
| Déploiement Clever Cloud | 1 min 48 s |

---

## Tests de charge (k6)

Tests réalisés avec **k6** sur deux environnements : développement local et production Clever Cloud.

### Scénario

| Paramètre | Valeur |
|-----------|--------|
| Utilisateurs virtuels | 20 |
| Utilisateurs virtuels | 50 |
| Durée totale | 3 min 30 s |
| Endpoints testés | `GET /api/courses/db/active` (boutique / détail formation), `GET /api/animations` (boutique) |

### Résultats

| Métrique | Développement | Production |
|----------|---------------|------------|
| Latence moyenne | 152 ms | 88 ms |
| Latence médiane | 95 ms | 57 ms |
| p(90) | 308 ms | 169 ms |
| p(95) | 388 ms | 268 ms |
| Taux d'erreur | 15,23 % | 1,82%|
| Débit | \~26 req/s | \~28 req/s |

### Interprétation

En production, les latences sont nettement inférieures à celles mesurées en développement. La médiane passe de 95 ms à 57 ms, le percentile 95 de 388 ms à 268 ms.

Sous une charge de 50 utilisateurs virtuels simultanés, le taux d'erreur atteint 1,82% (19 échecs sur 5 822 requêtes), ce qui est légèrement supérieur aux 1% souhaité. Dans des conditions plus représentatives de l'usage réel (20 utilisateurs virtuels simulatanés), le taux d'erreur tombe à 0%, confirmant la robustesse de l'application pour une charge nominale.