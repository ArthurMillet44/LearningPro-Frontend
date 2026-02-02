# Changelog


## [02/02/2026 - v0.6.0]

### Added
- **User Login** - Implémentation complète du flux de connexion utilisateur
  - Page de connexion (/login) avec formulaire sécurisé et validation
  - Hook `use-auth.ts` et `services/auth-service.ts` pour l'authentification
  - Champ mot de passe avec toggle d'affichage (icône "eye").

---

## [31/01/2026 - v0.5.0]

### Changed
- **Refactorisation Page Mentions Légales** - Utilisation des composants réutilisables (PageHeader, ContentSection, Article, Paragraph, ExternalLink)
  - Conversion en Functional Component typé (FC)
  - Suppression du CSS personnalisé (`legal.css`)
  - Amélioration de la structure sémantique avec composants
  - Design et accessibilité garantis par les composants

---

## [29/01/2026 - v0.4.0]

### Changed
- **Refactorisation Page CGV** - Utilisation des composants réutilisables (PageHeader, ContentSection, Article, etc.)
  - Réduction de ~300 lignes de code (500 → 200)
  - Suppression du CSS personnalisé (180 lignes → 0)
  - Design et accessibilité garantis par les composants
- **Refactorisation Page Contact** - Utilisation de PageHeader et ContentSection
  - Réduction de ~80 lignes de code
  - Suppression des styles header/section dupliqués
  - Cohérence avec la charte graphique garantie

### Improved
- **Maintenabilité** - Code plus lisible et plus facile à maintenir
- **Cohérence** - Design uniforme entre toutes les pages
- **Performance** - Moins de CSS à charger

---

## [29/01/2026 - v0.3.0]

### Added
- **Composants Réutilisables** - Création de 7 composants communs pour standardiser le développement
  - `PageHeader` : En-tête de page avec gradient bleu
  - `ContentSection` : Wrapper de contenu centré
  - `Article` : Section avec titre H2
  - `Subsection` : Sous-section avec titre H3
  - `Paragraph` : Paragraphe de texte uniforme
  - `List` : Liste à puces ou numérotée
  - `ExternalLink` : Lien externe sécurisé
- Documentation complète des composants (`src/components/common/README.md`)
- Guide technique des composants (`doc/technical/components.md`)

### Updated
- `.github/PERSONA.md` : Ajout de la règle obligatoire sur la réutilisation des composants
- `.github/copilot-instructions.md` : Ajout de la section composants réutilisables
- `doc/INDEX.md` : Référence au guide des composants

---

## [29/01/2026 - v0.2.0]

### Added
- **Page CGV (Conditions Générales de Vente)** - Ajout de la page `/cgv` avec contenu légal complet (14 sections)
- Route `/cgv` dans le routeur principal
- Documentation complète de la page CGV (`doc/features/cgv-page.md`)
- Design responsive conforme à la charte graphique (#37ACD4, #FDCB58, #F78CA0)
- Accessibilité WCAG 2.1 AA respectée

### Updated
- `doc/INDEX.md` : Ajout de la référence à la page CGV dans la section développeur

---

## [XX/XX/XXXX - Version]

### Added
- ...

### Fixed
- ...

### Updated
- ...

### Removed
- ...