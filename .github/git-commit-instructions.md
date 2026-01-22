# Git Commit Instructions – LearningPro

## Objectif
Adopter des messages de commit clairs, structurés et utiles pour garantir la lisibilité de l’historique du projet et faciliter la collaboration.

## Convention recommandée : Conventional Commits

Format général :
```
type(scope?): sujet court

Corps optionnel (explications, contexte, détails)

Footer optionnel (issues liées, breaking changes, etc.)
```

### Exemples de types
- feat : ajout de fonctionnalité
- fix : correction de bug
- docs : documentation uniquement
- style : formatage, indentation, etc. (pas de modification de code)
- refactor : refonte sans ajout de fonctionnalité ni correction de bug
- test : ajout ou correction de tests
- chore : tâches diverses (build, dépendances, etc.)

### Exemples de messages
```
feat(home): ajout du composant HeroSection
fix(api): gestion de l’erreur 404 sur getCourses
refactor(services): simplification du service d’authentification
chore: mise à jour des dépendances npm
```

### Bonnes pratiques
- Utiliser l’impératif pour le sujet (ex : "ajoute", "corrige", "met à jour")
- Limiter le sujet à 72 caractères
- Ajouter un corps si le commit n’est pas trivial
- Lier les issues dans le footer si besoin (ex : "Closes #12")
- Un commit = une modification logique

### Outils recommandés
- Utiliser un outil de commit assisté (ex : Commitizen, Husky, lint-staged)
- Un hook pre-commit peut être configuré pour vérifier la convention

## Ressources
- https://www.conventionalcommits.org/fr/v1.0.0/
- https://www.conventionalcommits.org/en/v1.0.0/

## Statut
Mise à jour : 20 janvier 2026 – convention validée par l’équipe
