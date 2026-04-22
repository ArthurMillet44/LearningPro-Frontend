/**
 * Composant Section
 * Section générique avec titre optionnel et contenu
 */
import type { FC, ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps {
  title?: string;
  icon?: string;
  children: ReactNode;
  variant?: 'default' | 'highlight' | 'neutral' | 'secondary';
  className?: string;
}

/**
 * Section - Conteneur générique pour organiser du contenu
 * @param title - Titre optionnel (sans balise h, à wrapper si nécessaire)
 * @param icon - Icône optionnelle
 * @param children - Contenu de la section
 * @param variant - Variant de style (default, highlight, neutral)
 * @param className - Classe CSS personnalisée
 */
const Section: FC<SectionProps> = ({
  title,
  icon,
  children,
  variant = 'default',
  className
}) => {
  return (
    <section className={`${styles.section} ${styles[variant]} ${className || ''}`}>
      {(title || icon) && (
        <div className={styles.header}>
          {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
          {title && <h3 className={styles.title}>{title}</h3>}
        </div>
      )}
      <div className={styles.content}>
        {children}
      </div>
    </section>
  );
};

export default Section;
