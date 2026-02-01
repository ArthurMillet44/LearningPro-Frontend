/**
 * Composant List - Liste à puces ou numérotée réutilisable
 * Utilisé pour afficher des listes avec style uniforme
 */
import type { FC, ReactNode } from 'react';
import styles from './List.module.css';

interface ListProps {
  /** Éléments de la liste */
  items?: string[];
  /** Enfants personnalisés (utiliser items OU children) */
  children?: ReactNode;
  /** Type de liste */
  type?: 'unordered' | 'ordered';
  /** Classe CSS personnalisée optionnelle */
  className?: string;
}

/**
 * Liste à puces ou numérotée avec style uniforme
 * @example
 * // Avec tableau de strings
 * <List items={["Item 1", "Item 2", "Item 3"]} />
 *
 * // Avec children personnalisés
 * <List>
 *   <li>Item avec <strong>formatage</strong></li>
 *   <li>Autre item</li>
 * </List>
 */
const List: FC<ListProps> = ({ items, children, type = 'unordered', className }) => {
  const Tag = type === 'ordered' ? 'ol' : 'ul';

  return (
    <Tag className={`${styles.list} ${styles[type]} ${className || ''}`}>
      {items
        ? items.map((item, index) => (
            <li key={index} className={styles.item}>
              {item}
            </li>
          ))
        : children}
    </Tag>
  );
};

export default List;
