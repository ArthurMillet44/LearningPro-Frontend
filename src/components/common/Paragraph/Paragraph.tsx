/**
 * Composant Paragraph - Paragraphe de texte réutilisable
 * Composant simple pour les paragraphes avec style uniforme
 */
import type { FC, ReactNode } from 'react';
import styles from './Paragraph.module.css';

interface ParagraphProps {
  /** Contenu du paragraphe */
  children: ReactNode;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
  /** Alignement du texte */
  align?: 'left' | 'center' | 'right' | 'justify';
}

/**
 * Paragraphe de texte avec style uniforme
 * @example
 * <Paragraph>
 *   Les présentes Conditions Générales de Vente...
 * </Paragraph>
 */
const Paragraph: FC<ParagraphProps> = ({ children, className, align = 'justify' }) => {
  return (
    <p className={`${styles.paragraph} ${styles[align]} ${className || ''}`}>
      {children}
    </p>
  );
};

export default Paragraph;
