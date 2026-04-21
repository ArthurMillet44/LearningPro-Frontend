/**
 * Composant Article - Article/section de contenu réutilisable
 * Utilisé pour structurer le contenu en sections avec titre
 */
import type { FC, ReactNode } from 'react';
import styles from './Article.module.css';

interface ArticleProps {
  /** Titre de l'article/section */
  title: string;
  /** Contenu de l'article */
  children: ReactNode;
  /** Identifiant unique (pour les ancres) */
  id?: string;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
  /** Afficher la bordure en bas (par défaut: true) */
  showBorder?: boolean;
}

/**
 * Article de contenu avec titre H2
 * @example
 * <Article title="1. Objet" id="objet">
 *   <Paragraph>Contenu de la section...</Paragraph>
 * </Article>
 */
const Article: FC<ArticleProps> = ({
  title,
  children,
  id,
  className,
  showBorder = true
}) => {
  return (
    <article
      id={id}
      className={`${styles.article} ${showBorder ? styles.bordered : ''} ${className || ''}`}
    >
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.content}>
        {children}
      </div>
    </article>
  );
};

export default Article;
