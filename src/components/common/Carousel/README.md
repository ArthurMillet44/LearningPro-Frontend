# Carousel 3D Rotatif

## Description

Composant de carousel 3D rotatif avec contrôles manuels qui affiche tous les éléments simultanément dans un effet cylindrique. Spécialement conçu pour Learning Pro avec les couleurs de la charte graphique.

## Caractéristiques

- 🎮 **Contrôles manuels** : Boutons précédent/suivant pour naviguer
- ✨ **Rotation 3D fluide** : Effet cylindrique élégant avec transitions douces
- 🎨 **Couleurs Learning Pro** : Utilise automatiquement les couleurs de la charte (#37ACD4, #FDCB58, #F78CA0)
- 📱 **Responsive** : Adapté à tous les écrans (desktop, tablette, mobile)
- 🔄 **Dynamique** : S'adapte automatiquement au nombre d'éléments (1 à n)
- 🎯 **Performance** : Animation GPU-accelerated avec CSS transform

## Utilisation

```typescript
import Carousel from '@/components/common/Carousel/Carousel';
import Card from '@/components/common/Card/Card';

const MyComponent = () => {
  const items = [
    <Card key={1}>Contenu 1</Card>,
    <Card key={2}>Contenu 2</Card>,
    <Card key={3}>Contenu 3</Card>,
  ];

  return <Carousel items={items} />;
};
```

## Props

| Prop | Type | Requis | Description |
|------|------|--------|-------------|
| `items` | `ReactNode[]` | ✅ | Tableau d'éléments React à afficher |
| `className` | `string` | ❌ | Classe CSS personnalisée optionnelle |

## Exemple avec données dynamiques

```typescript
import { useCourses } from '@/hooks/useCourses';
import Carousel from '@/components/common/Carousel/Carousel';
import Card from '@/components/common/Card/Card';
import styles from './MesFormations.module.css';

const MesFormations = () => {
  const { courses, loading, error } = useCourses();

  const courseCards = courses.map((course) => (
    <Card key={course.id} className={styles.courseCard}>
      <h3>{course.title}</h3>
      <p>{course.price}€</p>
    </Card>
  ));

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error.message}</p>;
  
  return <Carousel items={courseCards} />;
};
```

## Couleurs automatiques

Le carousel utilise un cycle de 6 couleurs basées sur la charte Learning Pro :

1. **Bleu turquoise** (#37ACD4) - Couleur principale
2. **Jaune doux** (#FDCB58) - Accent chaleureux
3. **Rose corail** (#F78CA0) - Accent doux
4-6. Répétition du cycle

Les couleurs sont appliquées automatiquement selon l'index de chaque élément dans le carousel.

## Customisation

### Vitesse de rotation

## Customisation

### Navigation

Le carousel utilise des boutons de contrôle stylisés aux couleurs Learning Pro.

Pour personnaliser les boutons, éditer `Carousel.module.css` :

```css
.controlButton {
  width: 60px;
  height: 60px;
  font-size: 2.5rem;
  /* ... */
}
```

### Vitesse de transition

Par défaut : 0.6s avec courbe cubic-bezier fluide.

Pour modifier, éditer `Carousel.module.css` :

```css
.inner {
  transition: transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1);
  /* Plus rapide : 0.3s, Plus lent : 1s */
}
```

### Dimensions des cartes

Par défaut :
- Desktop : 220px × 260px
- Tablette : 200px × 240px
- Mobile : 180px × 220px
- Très petit : 160px × 200px

Pour modifier, éditer les variables CSS dans `Carousel.module.css` :

```css
.inner {
  --w: 220px; /* Largeur */
  --h: 260px; /* Hauteur */
}
```

### Profondeur du cylindre

La profondeur est calculée automatiquement. Pour l'ajuster :

```css
.inner {
  --translateZ: calc((var(--w) + var(--h)) * 0.6); /* Facteur : 0.4 à 0.8 */
}
```

## Notes techniques

### Fonctionnement

1. **Disposition cylindrique** : Chaque élément est positionné sur un cylindre virtuel via `rotateY` et `translateZ`
2. **Rotation contrôlée** : La rotation est gérée par un state React et mise à jour via les boutons
3. **Perspective** : Vue 3D avec inclinaison légère (`rotateX`) pour un meilleur effet visuel
4. **Transitions fluides** : Courbes d'accélération pour un rendu naturel

### CSS Variables dynamiques

Le composant utilise des CSS variables pour :
- `--quantity` : Nombre total d'éléments
- `--index` : Position de chaque élément
- `--color-card` : Couleur RGB de chaque élément
- `--rotation` : Angle de rotation actuel (contrôlé par React)

### Performance

- Animation GPU-accelerated (transform 3D)
- Transitions CSS optimisées
- State React minimal (un seul nombre pour la rotation)

## Accessibilité

- ✅ **Boutons accessibles** : Labels ARIA et attributs title
- ✅ **Contrôle utilisateur** : Pas de rotation automatique imposée
- ✅ **Navigation au clavier** : Boutons focusables

### Amélioration motion-safe

Pour respecter les préférences de mouvement réduit :

```css
@media (prefers-reduced-motion: reduce) {
  .inner {
    transition: none;
  }
}
```

## Responsive Design

| Breakpoint | Dimensions | Vitesse |
|------------|------------|---------|
| > 1024px   | 280×320px  | 25s     |
| ≤ 1024px   | 240×280px  | 25s     |
| ≤ 768px    | 200×240px  | 30s     |
| ≤ 480px    | 160×200px  | 30s     |

## Migration depuis l'ancien carousel

### Ancien code (avec pagination)

```typescript
<Carousel items={items} itemsPerPage={3} />
```

### Nouveau code (3D rotatif)

```typescript
<Carousel items={items} />
```

**⚠️ Important** : La prop `itemsPerPage` n'existe plus. Tous les éléments sont affichés simultanément.

## Limitations

- **Nombre minimum recommandé** : 3 éléments pour un bon effet visuel
- **Nombre maximum testé** : 20 éléments (au-delà, le cylindre peut sembler trop dense)
- **Contenu des cartes** : Éviter le contenu trop long qui dépasse des dimensions fixes

## Compatibilité navigateurs

| Navigateur | Support |
|------------|---------|
| Chrome     | ✅ Full |
| Firefox    | ✅ Full |
| Safari     | ✅ Full |
| Edge       | ✅ Full |
| IE 11      | ❌ Non supporté (CSS transform 3D) |

## À faire (TODO)

- [ ] Ajouter support `prefers-reduced-motion`
- [ ] Permettre direction de rotation personnalisée
- [ ] Ajouter contrôles play/pause optionnels
- [ ] Supporter le swipe tactile pour rotation manuelle
- [ ] Ajouter option pour désactiver la pause au survol

## Version

- **Créé le** : 22 mars 2026
- **Dernière mise à jour** : 22 mars 2026
- **Version** : 2.0.0 (Refonte complète en 3D rotatif)
