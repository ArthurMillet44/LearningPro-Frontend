/**
 * Composant List - Liste réutilisable pour tous les types
 * Utilisé pour afficher des listes standard, notes avec puces custom, ou étapes numérotées
 */
import type { FC, ReactNode } from 'react';
import styles from './List.module.css';

interface ListItem {
  id?: string;
  content: ReactNode;
}

interface ListProps {
  /** Éléments de la liste (strings OU objets) */
  items?: string[] | ListItem[];
  /** Enfants personnalisés (utiliser items OU children) */
  children?: ReactNode;
  /** Type de liste : standard, notes avec puces custom, étapes numérotées */
  type?: 'unordered' | 'ordered' | 'notes-primary' | 'notes-secondary';
  /** Icône personnalisée pour les notes (défaut: →) */
  icon?: string;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
}

/**
 * Composant List générique pour tous les types de listes
 * @example
 * // Liste standard
 * <List items={["Item 1", "Item 2"]} />
 *
 * // Liste numérotée
 * <List items={["Étape 1", "Étape 2"]} type="ordered" />
 *
 * // Notes primaires avec puces custom
 * <List items={[{content: 'Note 1'}, {content: 'Note 2'}]} type="notes-primary" icon="•" />
 *
 * // Notes secondaires
 * <List items={["Note 1", "Note 2"]} type="notes-secondary" />
 *
 * // Avec children personnalisés
 * <List type="ordered">
 *   <li>Item avec <strong>formatage</strong></li>
 * </List>
 */
const List: FC<ListProps> = ({
  items,
  children,
  type = 'unordered',
  icon = '→',
  className
}) => {
  // Détermine la balise HTML
  const isNotesType = type === 'notes-primary' || type === 'notes-secondary';
  const Tag = type === 'ordered' ? 'ol' : 'ul';

  // Normalise les items (strings → objets)
  const normalizedItems = items?.map((item, index) => {
    if (typeof item === 'string') {
      return { id: `item-${index}`, content: item };
    }
    return item;
  });

  // Styles CSS à appliquer
  const listStyles = [styles.list];
  if (isNotesType) {
    listStyles.push(styles.notes);
    if (type === 'notes-secondary') {
      listStyles.push(styles.notesSecondary);
    }
  } else {
    listStyles.push(styles[type]);
  }

  return (
    <Tag className={`${listStyles.join(' ')} ${className || ''}`}>
      {normalizedItems
        ? normalizedItems.map((item, index) => (
            <li
              key={item.id || index}
              className={styles.item}
              {...(isNotesType && { 'data-icon': icon })}
            >
              {item.content}
            </li>
          ))
        : children}
    </Tag>
  );
};

export default List;
