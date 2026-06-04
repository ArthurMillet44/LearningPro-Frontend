# Composants Communs - LearningPro

Avant de créer un nouveau composant, vérifiez qu'aucun existant ne couvre déjà le besoin. Ce README est la source de vérité.

---

## Trouver rapidement ce dont vous avez besoin

| Je veux                                      | Composant à utiliser                  |
| -------------------------------------------- | ------------------------------------- |
| Mettre un titre en haut de page              | [`PageHeader`](#pageheader)           |
| Centrer et contraindre la largeur du contenu | [`ContentSection`](#contentsection)   |
| Structurer un article avec un H2             | [`Article`](#article)                 |
| Ajouter une sous-section avec un H3          | [`Subsection`](#subsection)           |
| Écrire un paragraphe de texte                | [`Paragraph`](#paragraph)             |
| Afficher une liste à puces ou numérotée      | [`List`](#list)                       |
| Naviguer vers une page interne               | [`InternalLink`](#internallink)       |
| Pointer vers un lien externe, email, tél.    | [`ExternalLink`](#externallink)       |
| Afficher un bouton                           | [`Button`](#button)                   |
| Saisir du texte dans un formulaire           | [`FormField`](#formfield)             |
| Afficher un menu déroulant                   | [`SelectField`](#selectfield)         |
| Afficher une case à cocher                   | [`CheckboxField`](#checkboxfield)     |
| Aligner des champs côte à côte               | [`FormRow`](#formrow)                 |
| Grouper des boutons                          | [`ButtonGroup`](#buttongroup)         |
| Afficher un message info / erreur / succès   | [`InfoBox`](#infobox)                 |
| Encadrer du contenu avec un titre optionnel  | [`Section`](#section)                 |
| Afficher une carte avec effet hover          | [`Card`](#card)                       |
| Faire défiler des éléments en 3D             | [`Carousel`](#carousel)               |
| Afficher du contenu sous forme d'onglets     | [`TabPanel`](#tabpanel)               |
| Prévenir qu'une page est en construction     | [`ComingSoonModal`](#comingsoonmodal) |
| Afficher la barre de navigation              | [`Navbar`](#navbar)                   |

---

## Référence des composants

### PageHeader

En-tête de page avec fond en gradient bleu.

```tsx
<PageHeader
  title="Conditions Générales de Vente"
  subtitle="Dernière mise à jour le 14/01/2026"
/>
```

| Prop        | Type               | Requis | Défaut | Notes |
| ----------- | ------------------ | ------ | ------ | ----- |
| `title`     | string             | oui    | -      |       |
| `subtitle`  | string / ReactNode | non    | -      |       |
| `className` | string             | non    | -      |       |

---

### ContentSection

Wrapper qui centre le contenu et lui applique une largeur maximale.

```tsx
<ContentSection maxWidth="medium">{/* ... */}</ContentSection>
```

| Prop        | Type                         | Défaut   | Notes               |
| ----------- | ---------------------------- | -------- | ------------------- |
| `maxWidth`  | `narrow` / `medium` / `wide` | `medium` | 700 / 900 / 1100 px |
| `className` | string                       | -        |                     |

---

### Article

Section de contenu avec titre H2. Convient au découpage en articles numérotés.

```tsx
<Article title="1. Objet" id="objet" showBorder>
  <Paragraph>...</Paragraph>
</Article>
```

| Prop         | Type    | Défaut | Notes                        |
| ------------ | ------- | ------ | ---------------------------- |
| `title`      | string  | -      | Requis                       |
| `id`         | string  | -      | Pour les ancres              |
| `showBorder` | boolean | `true` | Bordure de séparation en bas |
| `className`  | string  | -      |                              |

---

### Subsection

Sous-section avec titre H3, à utiliser à l'intérieur d'un `Article`.

```tsx
<Subsection title="6.1 Financement personnel">
  <Paragraph>...</Paragraph>
</Subsection>
```

---

### Paragraph

Paragraphe de texte avec style uniforme.

```tsx
<Paragraph align="justify">Les présentes conditions...</Paragraph>
```

| Prop    | Type                                    | Défaut    |
| ------- | --------------------------------------- | --------- |
| `align` | `left` / `center` / `right` / `justify` | `justify` |

---

### List

Liste à puces, numérotée ou avec icône personnalisée.

```tsx
// Liste simple
<List items={["Item 1", "Item 2"]} />

// Liste numérotée
<List items={["Étape 1", "Étape 2"]} type="ordered" />

// Avec icône, couleur primaire (#37ACD4)
<List items={[{content: "Note 1"}]} type="notes-primary" icon="→" />

// Avec icône, couleur accent (#F78CA0)
<List items={["Note 2"]} type="notes-secondary" icon="•" />

// Avec children libres
<List type="ordered">
  <li>Item avec <strong>formatage</strong></li>
</List>
```

| Prop       | Type                                                          | Défaut      |
| ---------- | ------------------------------------------------------------- | ----------- |
| `items`    | `string[]` ou `{ id?: string; content: string }[]`            | -           |
| `children` | ReactNode                                                     | -           |
| `type`     | `unordered` / `ordered` / `notes-primary` / `notes-secondary` | `unordered` |
| `icon`     | string                                                        | `→`         |

Utilisez `items` **ou** `children`, pas les deux.

---

### InternalLink

Lien vers une route interne via React Router (sans rechargement de page).

```tsx
<InternalLink to="/cgv">Conditions Générales de Vente</InternalLink>
```

---

### ExternalLink

Lien vers une URL externe. S'ouvre dans un nouvel onglet par défaut.

```tsx
<ExternalLink href="https://example.com">Visiter le site</ExternalLink>
<ExternalLink href="mailto:contact@example.com" variant="email">contact@example.com</ExternalLink>
<ExternalLink href="tel:+33123456789" variant="phone">01 23 45 67 89</ExternalLink>
```

| Prop      | Type                          | Défaut    |
| --------- | ----------------------------- | --------- |
| `href`    | string                        | -         |
| `newTab`  | boolean                       | `true`    |
| `variant` | `default` / `email` / `phone` | `default` |

---

### Button

```tsx
<Button variant="primary" onClick={handleClick}>
  Envoyer
</Button>
```

---

### FormField

Champ de saisie texte avec label, validation et message d'erreur intégré.

```tsx
<FormField
  id="email"
  name="email"
  type="email"
  label="Email"
  value={formData.email}
  onChange={handleChange}
  error={errors.email}
  required
/>
```

---

### SelectField

```tsx
<SelectField
  id="subject"
  name="subject"
  label="Sujet"
  value={formData.subject}
  onChange={handleChange}
  options={["Option 1", "Option 2"]}
  required
/>
```

---

### CheckboxField

```tsx
<CheckboxField
  name="acceptTerms"
  checked={formData.acceptTerms}
  onChange={handleCheckboxChange}
  label="J'accepte les conditions d'utilisation"
  error={errors.acceptTerms}
/>
```

---

### FormRow

Organise des champs en colonnes. Passe automatiquement en colonne unique sur mobile.

```tsx
// Deux colonnes (défaut)
<FormRow>
  <FormField label="Prénom" name="firstName" ... />
  <FormField label="Nom" name="lastName" ... />
</FormRow>

// Une colonne
<FormRow columns={1}>
  <FormField label="Adresse" name="address" ... />
</FormRow>
```

| Prop      | Type      | Défaut |
| --------- | --------- | ------ |
| `columns` | `1` / `2` | `2`    |

---

### ButtonGroup

Regroupe des boutons avec espacement uniforme.

```tsx
<ButtonGroup align="center" gap="large">
  <Button variant="primary">Confirmer</Button>
  <Button variant="secondary">Annuler</Button>
</ButtonGroup>
```

| Prop        | Type                         | Défaut       |
| ----------- | ---------------------------- | ------------ |
| `align`     | `left` / `center` / `right`  | `left`       |
| `direction` | `horizontal` / `vertical`    | `horizontal` |
| `gap`       | `small` / `medium` / `large` | `medium`     |

Sur mobile, la direction horizontale devient verticale automatiquement.

---

### InfoBox

Message contextuel avec icône.

```tsx
<InfoBox icon="ℹ️" variant="info">Ceci est un message informatif</InfoBox>
<InfoBox icon="✓" variant="success">Opération réussie</InfoBox>
<InfoBox icon="⚠️" variant="warning">Attention</InfoBox>
<InfoBox icon="✕" variant="error">Une erreur est survenue</InfoBox>
```

| Prop      | Type                                     | Défaut |
| --------- | ---------------------------------------- | ------ |
| `icon`    | ReactNode                                | -      |
| `variant` | `info` / `success` / `warning` / `error` | `info` |

---

### Section

Conteneur générique avec titre et icône optionnels.

```tsx
<Section title="Instructions" icon="📝">
  <p>...</p>
</Section>

<Section variant="highlight" title="Important">
  <p>...</p>
</Section>
```

| Prop      | Type                                | Défaut    |
| --------- | ----------------------------------- | --------- |
| `title`   | string                              | -         |
| `icon`    | string                              | -         |
| `variant` | `default` / `highlight` / `neutral` | `default` |

---

### Card

Carte avec ombre portée et effet de survol.

```tsx
<Card className={styles.customCard} onClick={handleClick}>
  <h3>Formation React</h3>
  <p>199 €</p>
</Card>
```

| Prop      | Type          | Notes                   |
| --------- | ------------- | ----------------------- |
| `onClick` | () => void    | Rend la carte cliquable |
| `style`   | CSSProperties | Style inline            |

---

### Carousel

Carousel 3D rotatif automatique, avec pause au survol. Affiche tous les éléments simultanément en rotation continue.

```tsx
const items = courses.map((course) => (
  <Card key={course.id}>
    <h3>{course.title}</h3>
  </Card>
));

<Carousel items={items} />;
```

Recommandé : entre 3 et 20 éléments. Pour la doc complète, voir `Carousel/README.md`.

---

### TabPanel

Panneau à onglets avec état interne.

```tsx
<TabPanel
  tabs={[
    { label: "Objectifs", content: <p>...</p> },
    { label: "Prérequis", content: <p>...</p> },
  ]}
/>
```

L'interface `Tab` est exportée si vous avez besoin de typer vos données :

```tsx
import type { Tab } from "@/components/common/TabPanel/TabPanel";
```

---

### ComingSoonModal

Modale à afficher lorsqu'une page n'est pas encore disponible.

```tsx
const [isOpen, setIsOpen] = useState(false);

<ComingSoonModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  pageName="Boutique"
  message="Cette section arrive bientôt."
/>;
```

| Prop       | Type       | Requis | Notes                              |
| ---------- | ---------- | ------ | ---------------------------------- |
| `isOpen`   | boolean    | oui    |                                    |
| `onClose`  | () => void | oui    |                                    |
| `pageName` | string     | non    | Affiché dans le titre de la modale |
| `message`  | string     | non    | Message personnalisé               |

La modale se ferme via le bouton, le clic sur l'overlay ou la touche `Escape`. Le scroll de la page est bloqué quand elle est ouverte.

---

### Navbar

```tsx
<Navbar />
```

---

## Ajouter un nouveau composant

Si aucun composant existant ne convient, créez-en un et mettez à jour ce README en suivant la structure ci-dessus : description courte, exemple minimal, tableau des props.
