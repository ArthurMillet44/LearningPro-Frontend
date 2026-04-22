/**
 * Composant InfoBox
 * Boîte d'information avec icône et contenu personnalisé
 */
import type { FC, ReactNode } from 'react';
import styles from './InfoBox.module.css';

type InfoBoxVariant = 'info' | 'success' | 'warning' | 'error';

interface InfoBoxProps {
  children: ReactNode;
  variant?: InfoBoxVariant;
  className?: string;
}

/**
 * InfoBox - Affiche un message informatif avec icône
 * @param children - Contenu de la boîte
 * @param variant - Type de boîte (info, success, warning, error)
 * @param className - Classe CSS personnalisée
 */
const InfoBox: FC<InfoBoxProps> = ({
  children,
  variant = 'info',
  className
}) => {
  return (
    <section className={`${styles.infoBox} ${styles[variant]} ${className || ''}`}>
      <div className={styles.content}>
        {children}
      </div>
    </section>
  );
};

export default InfoBox;
