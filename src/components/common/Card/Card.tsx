/**
 * Composant Card générique réutilisable
 */

import type { FC, ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  /** Contenu de la card */
  children: ReactNode;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
  /** Handler au clic sur la card */
  onClick?: () => void;
  /** Style personnalisé */
  style?: React.CSSProperties;
  /** Afficher le badge Premium en coin supérieur gauche */
  showPremiumBadge?: boolean;
  /** Texte du badge (par défaut: "Premium") */
  badgeText?: string;
}

/**
 * Composant Card - Carte générique avec style par défaut
 * @example
 * <Card>
 *   <h3>Titre</h3>
 *   <p>Contenu</p>
 * </Card>
 */
const Card: FC<CardProps> = ({ 
  children, 
  className, 
  onClick, 
  style,
  showPremiumBadge = false,
  badgeText = ''
}) => {
  return (
    <div 
      className={`${styles.card} ${className || ''}`}
      onClick={onClick}
      style={style}
    >
      {showPremiumBadge && (
        <span className={styles.premiumBadge} data-text={badgeText}></span>
      )}
      {children}
    </div>
  );
};

export default Card;
