/**
 * Exemple de composant Navbar avec lien vers la page de contact
 * À adapter selon votre structure de navigation
 */
import { useState, type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import BurgerButton from "../BurgerButton/BurgerButton";
import styles from "./Navbar.module.css";

/**
 * Composant Navbar avec liens de navigation principaux
 */
const Navbar: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  /**
   * Bascule l'état du menu burger
   */
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  /**
   * Vérifie si le lien est actif
   */
  const isActiveLink = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Bouton burger (visible seulement sur mobile) */}
        <BurgerButton
          isOpen={menuOpen}
          onClick={toggleMenu}
          className={styles.burger}
        />

        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoText}>Learning Pro</span>
        </Link>

        {/* Menu principal */}
        <ul className={`${styles.menu} ${menuOpen ? styles.active : ""}`}>
          <li>
            <Link
              to="/"
              className={isActiveLink("/") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              to="/formations"
              className={isActiveLink("/formations") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              Formations
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className={isActiveLink("/services") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/boutique"
              className={isActiveLink("/boutique") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              Boutique
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className={isActiveLink("/blog") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={isActiveLink("/about") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
              À propos
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={isActiveLink("/contact") ? styles.activeLink : ""}
              onClick={() => setMenuOpen(false)}
            >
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
