/**
 * Composant InternalLink - Lien interne réutilisable
 * Lien avec style uniforme pour la navigation interne
 */
import type {FC, ReactNode} from 'react';
import {Link} from 'react-router-dom';
import styles from './InternalLink.module.css';

interface InternalLinkProps {
    /** URL interne */
    to: string;
    /** Contenu du lien */
    children: ReactNode;
    /** Classe CSS personnalisée optionnelle */
    className?: string;
}

/**
 * Lien interne avec style uniforme
 * @example
 * <InternalLink to="/cgv">Conditions Générales de Vente</InternalLink>
 */
export const InternalLink: FC<InternalLinkProps> = ({to, children, className}) => {
    const finalClassName = className ? `${styles.link} ${className}` : styles.link;

    return (
        <Link className={finalClassName} to={to}>
            {children}
        </Link>
    );
};
