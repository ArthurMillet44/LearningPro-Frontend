/**
 * Exemple de composant Navbar avec lien vers la page de contact
 * À adapter selon votre structure de navigation
 */
import { useState, type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import BurgerButton from "../BurgerButton/BurgerButton";
import ComingSoonModal from "../ComingSoonModal/ComingSoonModal";
import UserIcon from "../../../assets/icons/UserIcon/UserIcon";
import CartShoppingIcon from "../../../assets/icons/CartShopping/CartShoppingIcon";
import styles from "./Navbar.module.css";

/**
 * Composant Navbar avec liens de navigation principaux
 */
const Navbar: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [comingSoonPage, setComingSoonPage] = useState<string | null>(null);
  const location = useLocation();

  const openComingSoon = (pageName: string) => {
    setMenuOpen(false);
    setComingSoonPage(pageName);
  };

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
    <>
      <ComingSoonModal
        isOpen={comingSoonPage !== null}
        onClose={() => setComingSoonPage(null)}
        pageName={comingSoonPage ?? undefined}
      />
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
                to={location.pathname}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  openComingSoon("Services");
                }}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to={location.pathname}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  openComingSoon("Boutique");
                }}
              >
                Boutique
              </Link>
            </li>
            <li>
              <Link
                to={location.pathname}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  openComingSoon("Blog");
                }}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to={location.pathname}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  openComingSoon("À propos");
                }}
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

          {/* Icônes utilitaires : Profil et Panier */}
          <div className={styles.iconButtons}>
            <Link
              to="/profile"
              className={styles.iconButton}
              aria-label="Profil"
            >
              <UserIcon className={styles.iconSvg} width={20} height={20} />
            </Link>
            <Link to="/cart" className={styles.iconButton} aria-label="Panier">
              <CartShoppingIcon
                className={styles.iconSvg}
                width={20}
                height={20}
              />
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
