/**
 * Composant Subsection - Sous-section avec titre H3
 * Utilisé dans les articles pour créer des sous-sections
 */
import type { FC, ReactNode } from 'react';
import styles from './Subsection.module.css';

interface SubsectionProps {
  /** Titre de la sous-section */
  title: string;
  /** Contenu de la sous-section */
  children: ReactNode;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
}

/**
 * Sous-section avec titre H3
 * @example
 * <Subsection title="6.1 Financement personnel">
 *   <Paragraph>En cas d'autofinancement...</Paragraph>
 * </Subsection>
 */
const Subsection: FC<SubsectionProps> = ({ title, children, className }) => {
  return (
    <div className={`${styles.subsection} ${className || ''}`}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default Subsection;
