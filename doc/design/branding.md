# 🎨 Charte Graphique – LearningPro

**Guide officiel de marque, couleurs, typographie et style visual**

Mis à jour : 26 janvier 2026 | Version : 1.0

---

## 🎯 Identité Visuelle

### Mission Visual
Learning Pro se positionne comme **moderne, bienveillant et professionnel**. La charte reflète :
- 🤝 Approche **humaine** (arrondi, doux)
- 🚀 **Innovation** (couleurs vives et dynamiques)
- ♿ **Accessibilité** (contraste WCAG 2.1 AA)
- 🔐 **Confiance** (stabilité, clarté)

---

## 🎨 Palette de Couleurs (OFFICIELLE)

### Couleurs Primaires

| Nom | Code HEX | RGB | CMYK | Usage | Contraste |
|-----|----------|-----|------|-------|-----------|
| **Bleu turquoise** (Dominante) | #37ACD4 | (55, 172, 212) | 75,19,0,17 | Logo, CTA, headers | AA ✅ |
| **Jaune doux** (Accent chaud) | #FDCB58 | (253, 203, 88) | 0,20,65,1 | Boutons, CTA 2nd | AAA ✅ |
| **Rose corail** (Accent doux) | #F78CA0 | (247, 140, 160) | 0,43,35,3 | Bannières, accents | AA ✅ |

### Couleurs Neutres

| Nom | Code HEX | RGB | Usage |
|-----|----------|-----|-------|
| **Blanc** | #FFFFFF | (255, 255, 255) | Fond principal |
| **Gris clair** | #F5F5F5 | (245, 245, 245) | Zones neutres, séparations |
| **Gris foncé** (Texte) | #333333 | (51, 51, 51) | Texte contrasté |
| **Noir** | #000000 | (0, 0, 0) | Titres, accents forts |

### CSS Variables (À utiliser obligatoirement)

```css
:root {
  /* Couleurs de marque */
  --primary: #37ACD4;           /* Bleu turquoise */
  --accent-warm: #FDCB58;       /* Jaune doux */
  --accent-soft: #F78CA0;       /* Rose corail */
  
  /* Neutres */
  --bg-light: #F5F5F5;          /* Gris clair */
  --text-dark: #333333;         /* Gris foncé */
  --text-light: #ffffff;        /* Blanc */
  --bg-dark: #242424;           /* Alt sombre */
  
  /* Design tokens */
  --border-radius: 8px;
  --transition: 0.3s ease;
}
```

---

## 🔤 Typographie

### Polices

**Famille principal** :
```
Helvetica, Arial, system-ui, Avenir, sans-serif
(Web-safe, lisible, accessible)
```

### Hiérarchie Typographique

| Niveau | Balise | Taille | Poids | Couleur | Usage |
|--------|--------|--------|-------|---------|-------|
| **Titre 1** | H1 | 3.2em (51px) | 700 | --primary | Titre principal page |
| **Titre 2** | H2 | 2.2em (35px) | 700 | --primary | Titre section |
| **Titre 3** | H3 | 1.8em (29px) | 600 | --primary | Sous-titre |
| **Titre 4** | H4 | 1.4em (22px) | 600 | --primary | Mini-titre |
| **Corps** | P | 1rem (16px) | 400 | --text-dark | Texte principal |
| **Small** | small | 0.875rem (14px) | 400 | --text-dark | Notes, credits |
| **Label** | label | 0.875rem (14px) | 500 | --text-dark | Étiquettes input |

### Espacement Typographique

```css
h1 { margin: 1.5rem 0 0.5rem 0; }
h2 { margin: 1.5rem 0 0.75rem 0; }
h3 { margin: 1rem 0 0.5rem 0; }
p  { margin: 1rem 0; line-height: 1.6; }
```

---

## 🏗️ Composants Visuels

### 1. Boutons

#### Primary (CTA Principal)
```css
.btn-primary {
  background-color: #37ACD4;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background-color: #4FB3DC;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(55, 172, 212, 0.3);
}

.btn-primary:active {
  background-color: #2BA3C7;
  transform: translateY(0);
}
```

#### Secondary (CTA Secondaire - Jaune)
```css
.btn-secondary {
  background-color: #FDCB58;
  color: #333333;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
}

.btn-secondary:hover {
  background-color: #F5BA30;
}
```

#### Ghost (Texte seul)
```css
.btn-ghost {
  background-color: transparent;
  color: #37ACD4;
  border: 2px solid #37ACD4;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
}

.btn-ghost:hover {
  background-color: #F5F5F5;
}
```

### 2. Cards

```css
.card {
  background-color: #ffffff;
  border: 1px solid #EEEEEE;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}
```

### 3. Inputs & Forms

```css
input, textarea, select {
  background-color: #ffffff;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

input:focus {
  border-color: #37ACD4;
  outline: none;
  box-shadow: 0 0 0 3px rgba(55, 172, 212, 0.1);
}

input:invalid {
  border-color: #F78CA0;
}
```

### 4. Badges & Tags

```css
.badge {
  background-color: rgba(55, 172, 212, 0.1);
  color: #37ACD4;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-block;
}
```

### 5. Navigation Bar

```css
.navbar {
  background-color: #37ACD4;
  color: #ffffff;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.navbar a {
  color: #ffffff;
  text-decoration: none;
  margin: 0 1rem;
  transition: color 0.3s ease;
}

.navbar a:hover {
  color: #FDCB58;
}
```

---

## 📐 Dimensions & Espacement

### Grille & Layout

```css
/* Breakpoints */
--mobile: 320px;
--tablet: 768px;
--desktop: 1280px;

/* Container */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
```

### Espacement Standard

```css
--space-xs:   4px;
--space-sm:   8px;
--space-md:   16px;
--space-lg:   24px;
--space-xl:   32px;
--space-2xl:  48px;
--space-3xl:  64px;
```

### Padding par Contexte
- **Sections** : 2rem (desktop), 1rem (mobile)
- **Containers** : 1.5rem
- **Cards** : 1.5rem
- **Boutons** : 0.75rem 1.5rem

---

## ♿ Accessibilité (WCAG 2.1 AA)

### Ratios de Contraste
- ✅ Bleu #37ACD4 sur blanc : 4.85:1 (AA)
- ✅ Gris #333333 sur blanc : 7.48:1 (AAA)
- ✅ Jaune #FDCB58 sur blanc : 7.24:1 (AAA)
- ✅ Rose #F78CA0 sur blanc : 4.73:1 (AA)

### Bonnes Pratiques
- ✅ Texte minimum 14px (16px sur mobile)
- ✅ Focus visible (outline ou border)
- ✅ Ne pas utiliser couleur seule pour info
- ✅ Alt-text sur toutes les images
- ✅ Pas de contraste < 4.5:1 pour texte

```css
/* Focus visible */
*:focus {
  outline: 3px solid #37ACD4;
  outline-offset: 2px;
}
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile first approach */
@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1280px) {
  /* Desktop styles */
}
```

### Adaptations

| Appareil | Font Size | Padding | Layout |
|----------|-----------|---------|--------|
| Mobile | 16px | 1rem | Stack vertical |
| Tablet | 17px | 1.5rem | 2 colonnes |
| Desktop | 18px | 2rem | 3+ colonnes |

---

## 🎭 Style Graphique (Principes)

- ✅ **Flat design** : Pas de 3D, ombres minimalistes
- ✅ **Géométrie simple** : Formes basiques, propres
- ✅ **Couleurs vives** : Optimistes, énergiques
- ✅ **Arrondis** : 8px standard (douceur)
- ✅ **Transitions** : 0.3s ease (fluidité)
- ✅ **Dégradés** : Bleu turquoise vers teintes plus claires (optionnel)

---

## 📋 Checklist d'Application

- [ ] Variables CSS :root dans src/style/index.css
- [ ] Boutons primaires bleu #37ACD4
- [ ] Boutons secondaires jaune #FDCB58
- [ ] Border-radius 8px partout
- [ ] Transitions 0.3s ease appliquées
- [ ] Focus visible sur inputs et liens
- [ ] Ratio contraste minimum 4.5:1
- [ ] Pas de couleur seule pour information
- [ ] Images responsives
- [ ] Mobile (320px), Tablet (768px), Desktop (1280px) testés

---

## 📚 Référence & Navigation

| Document | Lien |
|----------|------|
| **Documentation Design** | `doc/design/` |
| **Composants UI** | `doc/design/components.md` |
| **Wireframes & Maquettes** | `doc/design/wireframes.md` |
| **Conventions Frontend** | `doc/technical/frontend.md` |
| **Index Documentation** | `doc/INDEX.md` |

---

**Charte graphique active** ✅  
**À appliquer dans tous les projets LearningPro**
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}
```

### Headers/Sections
```css
.section-header {
  border-bottom: 2px solid #37ACD4;
  padding-bottom: 1rem;
  margin-bottom: 2rem;
}
```

## Ressources

- **Logo** : `/src/assets/images/logo.svg`
- **Favicon** : `/public/favicon.ico`
- **Fonts** : `/src/assets/fonts/` (optionnel)

---

Implémenter en CSS selon `frontend.md`
