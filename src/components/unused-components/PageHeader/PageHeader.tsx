/**
 * Composant PageHeader - En-tête de page réutilisable
 * Utilisé pour afficher le titre et sous-titre d'une page
 * avec le gradient bleu de la charte graphique
 */
import type { FC, ReactNode } from "react";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  /** Titre principal de la page */
  title: string;
  /** Sous-titre ou description courte */
  subtitle?: string | ReactNode;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
}

/**
 * En-tête de page avec gradient bleu
 * @example
 * <PageHeader
 *   title="Conditions Générales de Vente"
 *   subtitle="Dernière mise à jour le 14/01/2026"
 * />
 */
const PageHeader: FC<PageHeaderProps> = ({ title, subtitle, className }) => {
  return (
    <section className={`${styles.header} ${className || ""}`}>
      <div className={styles.container}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && (
          <div className={styles.subtitle}>
            {typeof subtitle === "string" ? subtitle : subtitle}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
