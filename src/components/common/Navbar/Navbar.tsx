/**
 * Exemple de composant Navbar avec lien vers la page de contact
 * À adapter selon votre structure de navigation
 */
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

/**
 * Composant Navbar avec liens de navigation principaux
 */
const Navbar: FC = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoText}>Learning Pro</span>
        </Link>

        {/* Menu principal */}
        <ul className={styles.menu}>
          <li>
            <Link to="/">Accueil</Link>
          </li>
          <li>
            <Link to="/formations">Formations</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to="/boutique">Boutique</Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
          <li>
            <Link to="/about">À propos</Link>
          </li>
          <li>
            <Link to="/contact" className={styles.contactLink}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Bouton CTA secondaire (optionnel) */}
        <div className={styles.cta}>
          <Link to="/contact" className={styles.ctaButton}>
            Nous contacter
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
