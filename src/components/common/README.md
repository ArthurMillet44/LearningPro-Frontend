# 📦 Composants Communs Réutilisables - LearningPro

Ce dossier contient tous les composants React réutilisables du projet.

---

## 🎯 RÈGLE OBLIGATOIRE POUR LES AGENTS IA

**⚠️ AVANT DE CRÉER UN NOUVEAU COMPOSANT :**

1. ✅ **VÉRIFIER** si un composant existant correspond au besoin
2. ✅ **RÉUTILISER** les composants existants au maximum
3. ✅ **CRÉER** un nouveau composant UNIQUEMENT si aucun ne convient
4. ✅ **DOCUMENTER** tout nouveau composant créé dans ce README

---

## 🔍 Navigation Rapide par Type

**Besoin de trouver un composant ?** Cherchez par catégorie :

- 🎨 **Structure de Page** → [PageHeader](#pageheader), [ContentSection](#contentsection)
- 📝 **Contenu & Texte** → [Article](#article), [Subsection](#subsection), [Paragraph](#paragraph), [List](#list)
- 🔗 **Liens & Navigation** → [InternalLink](#internallink), [ExternalLink](#externallink), [Navbar](#navbar)
- 🎛️ **Formulaires** → [Button](#button), [FormField](#formfield), [SelectField](#selectfield), [CheckboxField](#checkboxfield), [FormRow](#formrow), [ButtonGroup](#buttongroup)
- 📋 **Listes Spécialisées** → [List](#list)
- 🔔 **Messages & Conteneurs** → [InfoBox](#infobox), [Section](#section), [Card](#card), [Carousel](#carousel)
- 🪟 **Modales** → [ComingSoonModal](#comingsoonmodal)

---

## 📚 Composants Disponibles

### 🎨 Structure de Page

#### PageHeader

**Fichier** : `PageHeader/PageHeader.tsx`  
**Usage** : En-tête de page avec gradient bleu

```typescript
import PageHeader from '@/components/common/PageHeader/PageHeader';

<PageHeader
  title="Conditions Générales de Vente"
  subtitle="Dernière mise à jour le 14/01/2026"
/>
```

**Props** :

- `title` (string, requis) - Titre principal
- `subtitle` (string | ReactNode, optionnel) - Sous-titre
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### ContentSection

**Fichier** : `ContentSection/ContentSection.tsx`  
**Usage** : Wrapper pour le contenu principal

```typescript
import ContentSection from '@/components/common/ContentSection/ContentSection';

<ContentSection maxWidth="medium">
  {/* Contenu */}
</ContentSection>
```

**Props** :

- `children` (ReactNode, requis) - Contenu de la section
- `maxWidth` ('narrow' | 'medium' | 'wide', défaut: 'medium') - Largeur maximale
- `className` (string, optionnel) - Classe CSS personnalisée

**Largeurs** :

- `narrow` : 700px
- `medium` : 900px
- `wide` : 1100px

---

### 📝 Contenu

#### Article

**Fichier** : `Article/Article.tsx`  
**Usage** : Section de contenu avec titre H2

```typescript
import Article from '@/components/common/Article/Article';

<Article title="1. Objet" id="objet" showBorder={true}>
  <Paragraph>Contenu...</Paragraph>
</Article>
```

**Props** :

- `title` (string, requis) - Titre de l'article
- `children` (ReactNode, requis) - Contenu
- `id` (string, optionnel) - ID pour ancre
- `showBorder` (boolean, défaut: true) - Afficher bordure en bas
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### Subsection

**Fichier** : `Subsection/Subsection.tsx`  
**Usage** : Sous-section avec titre H3

```typescript
import Subsection from '@/components/common/Subsection/Subsection';

<Subsection title="6.1 Financement personnel">
  <Paragraph>Contenu...</Paragraph>
</Subsection>
```

**Props** :

- `title` (string, requis) - Titre de la sous-section
- `children` (ReactNode, requis) - Contenu
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### Paragraph

**Fichier** : `Paragraph/Paragraph.tsx`  
**Usage** : Paragraphe de texte avec style uniforme

```typescript
import Paragraph from '@/components/common/Paragraph/Paragraph';

<Paragraph align="justify">
  Les présentes Conditions Générales...
</Paragraph>
```

**Props** :

- `children` (ReactNode, requis) - Contenu du paragraphe
- `align` ('left' | 'center' | 'right' | 'justify', défaut: 'justify') - Alignement
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### List

**Fichier** : `List/List.tsx`  
**Usage** : Liste à puces ou numérotée

```typescript
import List from '@/components/common/List/List';

// Liste standard
<List items={["Item 1", "Item 2", "Item 3"]} />

// Liste numérotée
<List items={["Étape 1", "Étape 2"]} type="ordered" />

// Notes primaires avec puces custom (couleur primary)
<List
  items={[
    {content: 'Note importante 1'},
    {content: 'Note importante 2'}
  ]}
  type="notes-primary"
  icon="→"
/>

// Notes secondaires avec puces custom (couleur accent-soft)
<List
  items={["Note secondaire 1", "Note secondaire 2"]}
  type="notes-secondary"
  icon="•"
/>

// Avec children personnalisés
<List type="ordered">
  <li>Item avec <strong>formatage</strong></li>
  <li>Autre item</li>
</List>
```

**Props** :

- `items` (string[] | ListItem[], optionnel) - Éléments de la liste (strings simples ou objets {id?, content})
- `children` (ReactNode, optionnel) - Éléments personnalisés (utiliser items OU children)
- `type` ('unordered' | 'ordered' | 'notes-primary' | 'notes-secondary', défaut: 'unordered') - Type de liste
- `icon` (string, défaut: '→') - Icône personnalisée pour les notes
- `className` (string, optionnel) - Classe CSS personnalisée

**Différence entre notes-primary et notes-secondary** :

- `notes-primary` : puces de couleur `var(--primary)` (bleu #37ACD4)
- `notes-secondary` : puces de couleur `var(--accent-soft)` (rose #F78CA0)

---

### 🔗 Navigation

#### InternalLink

**Fichier** : `InternalLink/InternalLink.tsx`  
**Usage** : Lien interne utilisant React Router (navigation sans rechargement)

```typescript
import InternalLink from '@/components/common/InternalLink/InternalLink';

<InternalLink to="/cgv">
  Conditions Générales de Vente
</InternalLink>

<InternalLink to="/politique-confidentialite">
  Politique de confidentialité
</InternalLink>
```

**Props** :

- `to` (string, requis) - Chemin interne de la route (ex: `/cgv`, `/politiques/confidentialite`)
- `children` (ReactNode, requis) - Contenu du lien
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### ExternalLink

**Fichier** : `ExternalLink/ExternalLink.tsx`  
**Usage** : Lien externe avec style et sécurité

```typescript
import ExternalLink from '@/components/common/ExternalLink/ExternalLink';

// Lien standard
<ExternalLink href="https://example.com">
  Visiter le site
</ExternalLink>

// Email
<ExternalLink href="mailto:contact@example.com" variant="email">
  contact@example.com
</ExternalLink>

// Téléphone
<ExternalLink href="tel:+33123456789" variant="phone">
  01 23 45 67 89
</ExternalLink>
```

**Props** :

- `href` (string, requis) - URL du lien
- `children` (ReactNode, requis) - Contenu du lien
- `newTab` (boolean, défaut: true) - Ouvrir dans nouvel onglet
- `variant` ('default' | 'email' | 'phone', défaut: 'default') - Type de lien
- `className` (string, optionnel) - Classe CSS personnalisée

---

### 🎛️ Formulaires

#### Button

**Fichier** : `Button/Button.tsx`  
**Usage** : Bouton réutilisable

```typescript
import Button from '@/components/common/Button/Button';

<Button variant="primary" onClick={handleClick}>
  Envoyer
</Button>
```

#### FormField

**Fichier** : `FormField/FormField.tsx`  
**Usage** : Champ de formulaire

```typescript
import FormField from '@/components/common/FormField/FormField';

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

#### SelectField

**Fichier** : `SelectField/SelectField.tsx`  
**Usage** : Champ select

```typescript
import SelectField from '@/components/common/SelectField/SelectField';

<SelectField
  id="subject"
  name="subject"
  label="Sujet"
  value={formData.subject}
  onChange={handleChange}
  options={['Option 1', 'Option 2']}
  required
/>
```

#### CheckboxField

**Fichier** : `CheckboxField/CheckboxField.tsx`  
**Usage** : Checkbox réutilisable avec label et message d'erreur

```typescript
import {CheckboxField} from '@/components/common/CheckboxField/CheckboxField';

<CheckboxField
  name="acceptTerms"
  checked={formData.acceptTerms}
  onChange={handleCheckboxChange}
  label="J'accepte que mes données soient traitées conformément à la politique de confidentialité"
  error={errors.acceptTerms}
/>
```

**Props** :

- `name` (string, requis) - Nom du champ
- `checked` (boolean, requis) - Valeur cochée
- `onChange` (function, requis) - Gestion du changement
- `label` (string | ReactNode, requis) - Libellé
- `error` (string, optionnel) - Message d'erreur
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### FormRow

**Fichier** : `FormRow/FormRow.tsx`  
**Usage** : Wrapper pour organiser les champs de formulaire en colonnes

```typescript
import FormRow from '@/components/common/FormRow/FormRow';
import FormField from '@/components/common/FormField/FormField';

// Deux colonnes (par défaut)
<FormRow>
  <FormField
    label="Prénom"
    name="firstName"
    value={formData.firstName}
    onChange={handleChange}
    required
  />
  <FormField
    label="Nom"
    name="lastName"
    value={formData.lastName}
    onChange={handleChange}
    required
  />
</FormRow>

// Une colonne
<FormRow columns={1}>
  <FormField
    label="Adresse complète"
    name="address"
    value={formData.address}
    onChange={handleChange}
  />
</FormRow>
```

**Props** :

- `children` (ReactNode, requis) - Champs de formulaire
- `columns` (1 | 2, défaut: 2) - Nombre de colonnes
- `className` (string, optionnel) - Classe CSS personnalisée

**Responsive** :

- Mobile : automatiquement en 1 colonne
- Desktop : nombre de colonnes défini

---

#### ButtonGroup

**Fichier** : `ButtonGroup/ButtonGroup.tsx`  
**Usage** : Wrapper pour organiser les boutons avec espacement uniforme

```typescript
import ButtonGroup from '@/components/common/ButtonGroup/ButtonGroup';
import Button from '@/components/common/Button/Button';

// Usage simple
<ButtonGroup>
  <Button type="submit" variant="primary">Envoyer</Button>
  <Button type="button" variant="secondary">Annuler</Button>
</ButtonGroup>

// Avec alignement et espacement
<ButtonGroup align="center" gap="large">
  <Button variant="primary">Confirmer</Button>
  <Button variant="secondary">Retour</Button>
</ButtonGroup>

// Vertical
<ButtonGroup direction="vertical">
  <Button variant="primary">Option 1</Button>
  <Button variant="secondary">Option 2</Button>
</ButtonGroup>
```

**Props** :

- `children` (ReactNode, requis) - Boutons du groupe
- `align` ('left' | 'center' | 'right', défaut: 'left') - Alignement des boutons
- `direction` ('horizontal' | 'vertical', défaut: 'horizontal') - Direction
- `gap` ('small' | 'medium' | 'large', défaut: 'medium') - Espacement
- `className` (string, optionnel) - Classe CSS personnalisée

**Responsive** :

- Mobile : direction horizontale devient verticale automatiquement

---

### 🔔 Conteneurs & Sections

#### InfoBox

**Fichier** : `InfoBox/InfoBox.tsx`  
**Usage** : Boîte d'information avec icône et contenu personnalisé

```typescript
import InfoBox from '@/components/common/InfoBox/InfoBox';

// Info standard
<InfoBox icon="ℹ️" variant="info">
  Ceci est un message informatif
</InfoBox>

// Succès
<InfoBox icon="✓" variant="success">
  Opération réussie !
</InfoBox>

// Avertissement
<InfoBox icon="⚠️" variant="warning">
  Attention, vérifiez ceci
</InfoBox>

// Erreur
<InfoBox icon="✕" variant="error">
  Une erreur est survenue
</InfoBox>
```

**Props** :

- `icon` (ReactNode, requis) - Icône (emoji ou composant)
- `children` (ReactNode, requis) - Contenu
- `variant` ('info' | 'success' | 'warning' | 'error', défaut: 'info') - Type
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### Section

**Fichier** : `Section/Section.tsx`  
**Usage** : Conteneur générique pour organiser du contenu

```typescript
import Section from '@/components/common/Section/Section';

// Simple
<Section>
  <p>Contenu simple</p>
</Section>

// Avec titre et icône
<Section title="Instructions" icon="📝">
  <p>Étapes à suivre...</p>
</Section>

// Variant highlight
<Section title="Important" variant="highlight" icon="⭐">
  <p>Information importante</p>
</Section>

// Variant neutral
<Section variant="neutral">
  <p>Contenu neutre</p>
</Section>
```

**Props** :

- `children` (ReactNode, requis) - Contenu
- `title` (string, optionnel) - Titre (sans balise h)
- `icon` (string, optionnel) - Icône emoji
- `variant` ('default' | 'highlight' | 'neutral', défaut: 'default') - Style
- `className` (string, optionnel) - Classe CSS personnalisée

---

#### Card

**Fichier** : `Card/Card.tsx`  
**Usage** : Carte générique avec style moderne (élévation, hover, bordure arrondie)

```typescript
import Card from '@/components/common/Card/Card';

// Card simple
<Card>
  <h3>Titre de la card</h3>
  <p>Contenu de la card</p>
</Card>

// Card avec classe personnalisée
<Card className={styles.customCard}>
  <h3>Formation React</h3>
  <p className={styles.price}>199€</p>
</Card>

// Card avec handler de clic
<Card onClick={() => handleClick()}>
  <h3>Clickable Card</h3>
</Card>
```

**Props** :

- `children` (ReactNode, requis) - Contenu de la card
- `className` (string, optionnel) - Classe CSS personnalisée
- `onClick` (() => void, optionnel) - Handler au clic
- `style` (React.CSSProperties, optionnel) - Style inline personnalisé

**Caractéristiques** :

- Ombre portée avec effet hover
- Bordure arrondie (8px)
- Transition fluide (0.3s)
- Au hover : élévation accrue + translation vers le haut

---

#### Carousel

**Fichier** : `Carousel/Carousel.tsx`  
**Usage** : Carousel 3D rotatif automatique avec effet cylindrique - Affiche tous les éléments simultanément en rotation continue

```typescript
import Carousel from '@/components/common/Carousel/Carousel';
import Card from '@/components/common/Card/Card';

// Exemple avec des formations
const courseCards = courses.map(course => (
  <Card key={course.id}>
    <h3>{course.title}</h3>
    <p>{course.price}€</p>
  </Card>
));

<Carousel items={courseCards} />

// Exemple avec des témoignages
const testimonials = testimonialsList.map(item => (
  <div key={item.id} className={styles.testimonial}>
    <p>"{item.text}"</p>
    <strong>{item.author}</strong>
  </div>
));

<Carousel items={testimonials} />
```

**Props** :

- `items` (ReactNode[], requis) - Tableau d'éléments React à afficher (tous affichés simultanément)
- `className` (string, optionnel) - Classe CSS personnalisée

**Caractéristiques** :

- ✨ **Rotation 3D automatique** : Effet cylindrique élégant avec rotation continue
- 🎨 **Couleurs Learning Pro** : Cycle automatique entre les 3 couleurs de la charte (#37ACD4, #FDCB58, #F78CA0)
- ⏸️ **Pause au survol** : Animation se met en pause pour faciliter la lecture
- 📱 **Responsive** : Adapté automatiquement (desktop: 280×320px, mobile: 160×200px)
- 🔄 **Dynamique** : S'adapte au nombre d'éléments (recommandé : 3-20)
- 🚀 **Performance** : Animation GPU-accelerated (CSS transform 3D)

**Note** : Version 2.0 - Refonte complète du carousel en 3D rotatif. L'ancien système avec pagination par flèches a été remplacé.

**Documentation complète** : `Carousel/README.md`

---

<<<<<<< HEAD
<<<<<<< HEAD

### 🪟 Modales

#### ComingSoonModal

**Fichier** : `ComingSoonModal/ComingSoonModal.tsx`
**Usage** : Modale informant l'utilisateur qu'une page est en cours de développement

````typescript
import ComingSoonModal from '@/components/common/ComingSoonModal/ComingSoonModal';

// Usage minimal
const [isOpen, setIsOpen] = useState(false);

<ComingSoonModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
/>

// Avec nom de page personnalisé
<ComingSoonModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  pageName="Boutique"
/>

// Avec message personnalisé
<ComingSoonModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  pageName="Blog"
  message="Cette section est en cours de rédaction. Revenez bientôt !"
/>
=======
#### TabPanel

**Fichier** : `TabPanel/TabPanel.tsx`
=======
#### TabPanel

**Fichier** : `TabPanel/TabPanel.tsx`
>>>>>>> 24c8027d6c2378ba709ee16cb8011d8aaf21ca18
**Usage** : Panneau à onglets générique avec gestion d'état interne

```typescript
import TabPanel from '@/components/common/TabPanel/TabPanel';

<TabPanel tabs={[
  { label: "Objectifs", content: <p>Contenu des objectifs...</p> },
  { label: "Prérequis", content: <p>Contenu des prérequis...</p> },
]} />
<<<<<<< HEAD
>>>>>>> d340ed6 (feat: Ajout d'un composant TabPanel + Modif README + Refonte graphique pages formation + Ajout couleur index.css)
````

**Props** :

<<<<<<< HEAD

- `isOpen` (boolean, requis) - Affiche ou masque la modale
- `onClose` (() => void, requis) - Callback de fermeture
- `pageName` (string, optionnel) - Nom de la page affiché dans le titre (`"[pageName]" arrive bientôt`)
- `message` (string, optionnel) - Message personnalisé (défaut : message générique sur la disponibilité prochaine)

**Comportements** :

- Fermeture via le bouton "Retour", le clic sur l'overlay ou la touche `Escape`
- Bloque le scroll de la page quand ouverte (`overflow: hidden`)
- # Animation d'entrée (fade + slide)
  =======

````

**Props** :

>>>>>>> 24c8027d6c2378ba709ee16cb8011d8aaf21ca18
- `tabs` (Tab[], requis) - Liste des onglets `{ label: string, content: ReactNode }`
- `className` (string, optionnel) - Classe CSS personnalisée

**Interface exportée** :

```typescript
import type { Tab } from "@/components/common/TabPanel/TabPanel";
````

<<<<<<< HEAD

> > > > > > > d340ed6 (feat: Ajout d'un composant TabPanel + Modif README + Refonte graphique pages formation + Ajout couleur index.css)

=======

> > > > > > > 24c8027d6c2378ba709ee16cb8011d8aaf21ca18

---

### 🧭 Navigation

#### Navbar

**Fichier** : `Navbar/Navbar.tsx`  
**Usage** : Barre de navigation

```typescript
import Navbar from '@/components/common/Navbar/Navbar';

<Navbar />
```

---

## 📖 Guide d'Utilisation

### Exemple complet : Page légale

```typescript
import PageHeader from '@/components/common/PageHeader/PageHeader';
import ContentSection from '@/components/common/ContentSection/ContentSection';
import Article from '@/components/common/Article/Article';
import Subsection from '@/components/common/Subsection/Subsection';
import Paragraph from '@/components/common/Paragraph/Paragraph';
import List from '@/components/common/List/List';
import ExternalLink from '@/components/common/ExternalLink/ExternalLink';

const MyLegalPage: FC = () => {
  return (
    <div>
      <PageHeader
        title="Ma Page Légale"
        subtitle="Dernière mise à jour le 29/01/2026"
      />

      <ContentSection maxWidth="medium">
        <Article title="1. Section Principale" id="section-1">
          <Paragraph>
            Ceci est un paragraphe de texte avec un{' '}
            <ExternalLink href="mailto:contact@example.com" variant="email">
              lien email
            </ExternalLink>.
          </Paragraph>

          <List items={[
            "Premier élément",
            "Deuxième élément",
            "Troisième élément"
          ]} />

          <Subsection title="1.1 Sous-section">
            <Paragraph>
              Contenu de la sous-section...
            </Paragraph>
          </Subsection>
        </Article>

        <Article title="2. Autre Section" id="section-2">
          <Paragraph>
            Plus de contenu...
          </Paragraph>
        </Article>
      </ContentSection>
    </div>
  );
};
```

---

## 🎨 Styles et Charte Graphique

Tous les composants respectent la charte graphique :

- **Couleurs** : `#37ACD4` (primaire), `#FDCB58` (accent), `#F78CA0` (doux)
- **Border-radius** : 8px
- **Transitions** : 0.3s ease
- **Typography** : line-height 1.8, font-size responsive
- **Responsive** : 3 breakpoints (768px, 480px)

---

## ✅ Checklist Agent IA

Avant de créer un composant :

- [ ] J'ai vérifié la liste des composants existants
- [ ] Aucun composant existant ne correspond à mon besoin
- [ ] J'ai créé le composant avec TypeScript strict
- [ ] J'ai créé le fichier CSS Module associé
- [ ] J'ai documenté les props avec JSDoc
- [ ] J'ai ajouté des exemples d'utilisation
- [ ] J'ai respecté la charte graphique
- [ ] J'ai rendu le composant responsive
- [ ] J'ai testé l'accessibilité (WCAG 2.1 AA)
- [ ] J'ai mis à jour ce README

---

## 📊 Composants Disponibles (Résumé par Type)

### 📍 Par Catégorie

#### 🎨 Structure de Page (2 composants)

| Composant          | Usage                         | Fichier                             |
| ------------------ | ----------------------------- | ----------------------------------- |
| **PageHeader**     | En-tête de page avec gradient | `PageHeader/PageHeader.tsx`         |
| **ContentSection** | Wrapper contenu centré        | `ContentSection/ContentSection.tsx` |

#### 📝 Contenu (4 composants)

| Composant      | Usage                 | Fichier                     |
| -------------- | --------------------- | --------------------------- |
| **Article**    | Section avec H2       | `Article/Article.tsx`       |
| **Subsection** | Sous-section avec H3  | `Subsection/Subsection.tsx` |
| **Paragraph**  | Paragraphe de texte   | `Paragraph/Paragraph.tsx`   |
| **List**       | Liste puces/numérotée | `List/List.tsx`             |

#### 🔗 Navigation (2 composants)

| Composant        | Usage                       | Fichier                         |
| ---------------- | --------------------------- | ------------------------------- |
| **InternalLink** | Lien interne (React Router) | `InternalLink/InternalLink.tsx` |
| **ExternalLink** | Lien externe sécurisé       | `ExternalLink/ExternalLink.tsx` |
| **Navbar**       | Barre de navigation         | `Navbar/Navbar.tsx`             |

#### 🎛️ Formulaires (6 composants)

| Composant         | Usage                      | Fichier                           |
| ----------------- | -------------------------- | --------------------------------- |
| **Button**        | Bouton réutilisable        | `Button/Button.tsx`               |
| **FormField**     | Champ de formulaire        | `FormField/FormField.tsx`         |
| **SelectField**   | Select de formulaire       | `SelectField/SelectField.tsx`     |
| **CheckboxField** | Checkbox avec label        | `CheckboxField/CheckboxField.tsx` |
| **FormRow**       | Wrapper champs en colonnes | `FormRow/FormRow.tsx`             |
| **ButtonGroup**   | Groupe de boutons          | `ButtonGroup/ButtonGroup.tsx`     |

#### 📋 Listes Spécialisées (1 composant)

<<<<<<< HEAD

<<<<<<< HEAD

| Composant | Usage                         | Fichier         |
| --------- | ----------------------------- | --------------- |
| **List**  | Listes avec types spécialisés | `List/List.tsx` |

#### 🔔 Conteneurs & Sections (2 composants)

| Composant   | Usage                            | Fichier               |
| ----------- | -------------------------------- | --------------------- |
| **InfoBox** | Boîte info/succès/erreur/warning | `InfoBox/InfoBox.tsx` |

#### 🪟 Modales (1 composant)

| Composant           | Usage                                   | Fichier                               |
| ------------------- | --------------------------------------- | ------------------------------------- |
| **ComingSoonModal** | Modale "page en cours de développement" | `ComingSoonModal/ComingSoonModal.tsx` |

=======

| Composant | Usage                         | Fichier         |
| --------- | ----------------------------- | --------------- |
| **List**  | Listes avec types spécialisés | `List/List.tsx` |

=======

| Composant | Usage                         | Fichier         |
| --------- | ----------------------------- | --------------- |
| **List**  | Listes avec types spécialisés | `List/List.tsx` |

> > > > > > > 24c8027d6c2378ba709ee16cb8011d8aaf21ca18

#### 🔔 Conteneurs & Sections (5 composants)

| Composant    | Usage                            | Fichier                 |
| ------------ | -------------------------------- | ----------------------- |
| **InfoBox**  | Boîte info/succès/erreur/warning | `InfoBox/InfoBox.tsx`   |
| **Section**  | Conteneur générique de contenu   | `Section/Section.tsx`   |
| **Card**     | Carte avec élévation et hover    | `Card/Card.tsx`         |
| **Carousel** | Carousel 2D rotatif automatique  | `Carousel/Carousel.tsx` |
| **TabPanel** | Panneau à onglets générique      | `TabPanel/TabPanel.tsx` |

<<<<<<< HEAD

> > > > > > > # d340ed6 (feat: Ajout d'un composant TabPanel + Modif README + Refonte graphique pages formation + Ajout couleur index.css)
> > > > > > >
> > > > > > > 24c8027d6c2378ba709ee16cb8011d8aaf21ca18

---

### 📈 Résumé Global

**Total** : 18 composants réutilisables

<<<<<<< HEAD
<<<<<<< HEAD
| Catégorie | Nombre | Types |
| ---------------------- | ------ | -------------------------------- |
| 🎨 Structure de Page | 2 | Header, Wrapper |
| 📝 Contenu | 4 | Titres, Paragraphes, Listes |
| 🔗 Navigation | 3 | Liens internes, externes, Navbar |
| 🎛️ Formulaires | 6 | Inputs, Buttons, Wrappers |
| 📋 Listes Spécialisées | 1 | List (avec types spécialisés) |
| 🔔 Conteneurs | 2 | InfoBox, Section |
| 🪟 Modales | 1 | ComingSoonModal |
=======
| Catégorie | Nombre | Types |
| ---------------------- | ------ | ------------------------------------------ |
| 🎨 Structure de Page | 2 | Header, Wrapper |
| 📝 Contenu | 4 | Titres, Paragraphes, Listes |
| 🔗 Navigation | 3 | Liens internes, externes, Navbar |
| 🎛️ Formulaires | 6 | Inputs, Buttons, Wrappers |
| 📋 Listes Spécialisées | 1 | List (avec types spécialisés) |
| 🔔 Conteneurs | 5 | InfoBox, Section, Card, Carousel, TabPanel |

> > > > > > > # d340ed6 (feat: Ajout d'un composant TabPanel + Modif README + Refonte graphique pages formation + Ajout couleur index.css)
> > > > > > >
> > > > > > > | Catégorie              | Nombre | Types                                      |
> > > > > > > | ---------------------- | ------ | ------------------------------------------ |
> > > > > > > | 🎨 Structure de Page   | 2      | Header, Wrapper                            |
> > > > > > > | 📝 Contenu             | 4      | Titres, Paragraphes, Listes                |
> > > > > > > | 🔗 Navigation          | 3      | Liens internes, externes, Navbar           |
> > > > > > > | 🎛️ Formulaires         | 6      | Inputs, Buttons, Wrappers                  |
> > > > > > > | 📋 Listes Spécialisées | 1      | List (avec types spécialisés)              |
> > > > > > > | 🔔 Conteneurs          | 5      | InfoBox, Section, Card, Carousel, TabPanel |
> > > > > > >
> > > > > > > 24c8027d6c2378ba709ee16cb8011d8aaf21ca18

---

## 🎨 Composants par Fonction

**Dernière mise à jour** : 17 février 2026  
**Version** : 1.7  
**Composants supprimés** : LoadingSpinner (inutilisé), NotesList (remplacé par List), StepsList (remplacé par List)

---

**💡 Rappel** : TOUJOURS réutiliser les composants existants avant d'en créer de nouveaux !
