import { useState, type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import styles from "./Navbar.module.css";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/formations", label: "Formations" },
  { to: "/contact", label: "Contact" },
];

const Navbar: FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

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
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cartBtn} aria-label="Panier">
            <ShoppingBag size={20} />
          </Link>
          <Link to="/login" className={styles.btnGhost}>Connexion</Link>
          <Link to="/signup" className={styles.btnPrimary}>S'inscrire</Link>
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
          <li>
            <div className={styles.mobileActions}>
              <Link to="/login" className={styles.btnGhost} onClick={() => setOpen(false)}>
                Connexion
              </Link>
              <Link to="/signup" className={styles.btnPrimary} onClick={() => setOpen(false)}>
                S'inscrire
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
