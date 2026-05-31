import { useState, type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LinkButton from "../../common/LinkButton/LinkButton";
import { useAuth } from "../../../hooks/use-auth";
import { useRole } from "../../../hooks/useRole";
import styles from "./Navbar.module.css";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/boutique", label: "Boutique" },
  { to: "/contact", label: "Contact" },
];

const Navbar: FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { isAdmin } = useRole();

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>L</div>
          <span className={styles.logoText}>LearningPro</span>
        </Link>

        <nav aria-label="Navigation principale">
          <ul className={styles.nav}>
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`${styles.navLink} ${isActive(l.to) ? styles.navLinkActive : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {isAdmin && (
              <li>
                <Link
                  to="/backoffice"
                  className={`${styles.navLink} ${styles.adminLink} ${isActive("/backoffice") ? styles.navLinkActive : ""}`}
                >
                  Backoffice
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.desktopBtns}>
            {isAuthenticated ? (
              <>
                <LinkButton to="/profile" variant="outline" size="sm">Mon profil</LinkButton>
                <LinkButton to="/logout" variant="ghost" size="sm">Déconnexion</LinkButton>
              </>
            ) : (
              <>
                <LinkButton to="/login" variant="ghost" size="sm">Connexion</LinkButton>
                <LinkButton to="/signup" variant="primary" size="sm">S'inscrire</LinkButton>
              </>
            )}
          </div>
          <button
            className={styles.burgerBtn}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`${styles.mobileMenu} ${open ? styles.open : ""}`}>
        <ul className={styles.mobileNav}>
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={styles.mobileNavLink}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          {isAdmin && (
            <li>
              <Link
                to="/backoffice"
                className={`${styles.mobileNavLink} ${styles.adminLink}`}
                onClick={() => setOpen(false)}
              >
                Backoffice
              </Link>
            </li>
          )}
          <li>
            <div className={styles.mobileActions}>
              {isAuthenticated ? (
                <>
                  <LinkButton to="/profile" variant="outline" size="sm">Mon profil</LinkButton>
                  <LinkButton to="/logout" variant="ghost" size="sm">Déconnexion</LinkButton>
                </>
              ) : (
                <>
                  <LinkButton to="/login" variant="ghost" size="sm">Connexion</LinkButton>
                  <LinkButton to="/signup" variant="primary" size="sm">S'inscrire</LinkButton>
                </>
              )}
            </div>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
