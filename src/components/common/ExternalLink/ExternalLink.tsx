/**
 * Composant ExternalLink - Lien externe réutilisable
 * Lien avec style uniforme et attributs de sécurité
 */
import type { FC, ReactNode } from 'react';
import styles from './ExternalLink.module.css';

interface ExternalLinkProps {
  /** URL du lien */
  href: string;
  /** Contenu du lien */
  children: ReactNode;
  /** Ouvrir dans un nouvel onglet (par défaut: true) */
  newTab?: boolean;
  /** Classe CSS personnalisée optionnelle */
  className?: string;
  /** Type de lien (affecte le style) */
  variant?: 'default' | 'email' | 'phone';
}

/**
 * Lien externe avec style uniforme et sécurité
 * @example
 * <ExternalLink href="https://example.com">
 *   Visiter le site
 * </ExternalLink>
 *
 * <ExternalLink href="mailto:contact@example.com" variant="email">
 *   contact@example.com
 * </ExternalLink>
 */
const ExternalLink: FC<ExternalLinkProps> = ({
  href,
  children,
  newTab = true,
  className,
  variant = 'default'
}) => {
  const isExternal = href.startsWith('http');
  const isEmail = href.startsWith('mailto:');
  const isPhone = href.startsWith('tel:');

  return (
    <a
      href={href}
      className={`${styles.link} ${styles[variant]} ${className || ''}`}
      target={newTab && isExternal ? '_blank' : undefined}
      rel={newTab && isExternal ? 'noopener noreferrer' : undefined}
      aria-label={
        isEmail
          ? `Envoyer un email à ${href.replace('mailto:', '')}`
          : isPhone
          ? `Appeler le ${href.replace('tel:', '')}`
          : undefined
      }
    >
      {children}
    </a>
  );
};

export default ExternalLink;
