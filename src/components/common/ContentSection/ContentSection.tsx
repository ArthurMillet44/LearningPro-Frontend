/**
 * Composant ContentSection - Section de contenu réutilisable
 * Wrapper pour le contenu principal d'une page
 */
import type { FC, ReactNode } from 'react';
import styles from './ContentSection.module.css';

interface ContentSectionProps {
  /** Contenu de la section */
  children: ReactNode;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
  /** Largeur maximale du contenu (par défaut: 900px) */
  maxWidth?: 'narrow' | 'medium' | 'wide';
}

/**
 * Section de contenu principal avec centrage et padding
 * @example
 * <ContentSection maxWidth="medium">
 *   <Article title="Section 1">...</Article>
 * </ContentSection>
 */
const ContentSection: FC<ContentSectionProps> = ({
  children,
  className,
  maxWidth = 'medium'
}) => {
  return (
    <section className={`${styles.contentSection} ${className || ''}`}>
      <div className={styles.container}>
        <div className={`${styles.content} ${styles[maxWidth]}`}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
