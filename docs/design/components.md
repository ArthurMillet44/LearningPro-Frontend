# 🎨 Composants UI Réutilisables – LearningPro

**Guide des composants React à utiliser dans le projet**

Mis à jour : 26 janvier 2026 | Version : 1.0

---

## 📋 Table des Matières

1. [Composants Courants](#composants-courants)
2. [Button](#Button)
4. [Formulaires](#Formulaires)
5. [Navigation](#navigation)
6. [Alertes & Notifications](#alertes--notifications)
7. [Layout](#layout)
8. [Patterns](#patterns)

---

## 🎯 Composants Courants

### Button

**Localisation** : `src/components/common/Button/Button.tsx`

#### Variantes

##### Primary (Bleu turquoise)
```typescript
interface Props {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<Props> = ({ label, onClick, disabled }) => (
  <button className="btn-primary" onClick={onClick} disabled={disabled}>
    {label}
  </button>
);
```

**CSS** :
```css
.btn-primary {
  background-color: var(--primary);        /* #37ACD4 */
  color: var(--text-light);                /* #ffffff */
  border: none;
  border-radius: var(--border-radius);     /* 8px */
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition);       /* 0.3s ease */
}

.btn-primary:hover:not(:disabled) {
  background-color: #4FB3DC;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(55, 172, 212, 0.3);
}

.btn-primary:active:not(:disabled) {
  background-color: #2BA3C7;
  transform: translateY(0);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

##### Secondary (Jaune doux)
```css
.btn-secondary {
  background-color: var(--accent-warm);    /* #FDCB58 */
  color: var(--text-dark);                 /* #333333 */
  border: none;
  border-radius: var(--border-radius);
  padding: 0.75rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition);
}

.btn-secondary:hover:not(:disabled) {
  background-color: #F5BA30;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(253, 203, 88, 0.3);
}

.btn-secondary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

---
## 📝 Formulaires

### Input Text
```typescript
interface Props {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const InputText: React.FC<Props> = ({ label, placeholder, value, onChange, error }) => (
  <div className="form-group">
    {label && <label>{label}</label>}
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={error ? 'input input-error' : 'input'}
    />
    {error && <span className="error">{error}</span>}
  </div>
);
```

**CSS** :
```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-dark);
}

.input {
  background-color: var(--text-light);     /* #ffffff */
  border: 1px solid #E0E0E0;
  border-radius: var(--border-radius);     /* 8px */
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all var(--transition);
}

.input:focus {
  border-color: var(--primary);            /* #37ACD4 */
  outline: none;
  box-shadow: 0 0 0 3px rgba(55, 172, 212, 0.1);
}

.input:invalid,
.input.input-error {
  border-color: var(--accent-soft);        /* #F78CA0 */
}

.error {
  color: var(--accent-soft);               /* #F78CA0 */
  font-size: 0.875rem;
}
```

### Textarea
```css
textarea {
  background-color: var(--text-light);
  border: 1px solid #E0E0E0;
  border-radius: var(--border-radius);
  padding: 0.75rem 1rem;
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all var(--transition);
}

textarea:focus {
  border-color: var(--primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(55, 172, 212, 0.1);
}
```

---

## 🧭 Navigation

### Navbar
```typescript
export const Navbar: React.FC = () => (
  <nav className="navbar">
    <div className="navbar-container">
      <h1 className="navbar-logo">LearningPro</h1>
      <ul className="navbar-menu">
        <li><a href="/">Accueil</a></li>
        <li><a href="/courses">Formations</a></li>
        <li><a href="/about">À propos</a></li>
      </ul>
    </div>
  </nav>
);
```

**CSS** :
```css
.navbar {
  background-color: var(--primary);        /* #37ACD4 */
  color: var(--text-light);                /* #ffffff */
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-logo {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.navbar-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.navbar-menu a {
  color: var(--text-light);
  text-decoration: none;
  transition: color var(--transition);
}

.navbar-menu a:hover {
  color: var(--accent-warm);               /* #FDCB58 */
}
```

---

### Composition & Reusability

✅ **À faire** :
- Composants petits et spécialisés
- Props typées (interface Props {})
- CSS Modules pour isoler les styles
- Commentaires JSDoc sur composants complexes
- Exporter en export const (pas export default)

❌ **À éviter** :
- Composants géants (> 200 lignes)
- Logique métier dans composants
- Styles globals qui collisionnent
- Pas de types TypeScript
- Export default

---

## 🎯 Checklist d'Utilisation

### Pour chaque nouveau composant
- [ ] Localiser dans `src/components/common/` ou `src/components/pages/`
- [ ] Créer fichier `MyComponent.tsx` + `MyComponent.module.css`
- [ ] Typer avec interface Props
- [ ] Ajouter JSDoc commentaire
- [ ] Utiliser export const (pas export default)
- [ ] Tester styles avec variables CSS :root
- [ ] Responsive (mobile, tablet, desktop)
- [ ] Respecter charte graphique (#37ACD4, #FDCB58, #F78CA0)
- [ ] Accessibilité WCAG 2.1 AA

---

## 📚 Ressources

| Document | Lien |
|----------|------|
| **Charte Graphique** | `doc/design/branding.md` |
| **Architecture Frontend** | `doc/technical/frontend.md` |
| **Conventions Code** | `doc/guides/dev-workflow.md` |
| **Index Documentation** | `doc/INDEX.md` |

---

## 📞 Propriétaire

**Responsable** : Graphiste / Lead Frontend  
**Mise à jour** : 26 janvier 2026  
**Versions composants** : 1.0

---

**Composants à jour** ✅  
**Prêts pour utilisation** 🚀
