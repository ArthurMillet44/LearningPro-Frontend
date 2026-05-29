import type { FC } from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const Footer: FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>L</div>
              <span className={styles.logoText}>LearningPro</span>
            </Link>
            <p className={styles.tagline}>
              L'expertise en ingénierie pédagogique au service des organisations
              qui veulent transformer leurs apprenants.
            </p>
          </div>

          <div>
            <p className={styles.colTitle}>Navigation</p>
            <ul className={styles.linkList}>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/formations">Formations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Compte</p>
            <ul className={styles.linkList}>
              <li><Link to="/login">Connexion</Link></li>
              <li><Link to="/signup">S'inscrire</Link></li>
              <li><Link to="/profile">Mon espace personnel</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} LearningPro. Tous droits réservés.
          </p>
          <div className={styles.legalLinks}>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/cgv">CGV</Link>
            <Link to="/cgu">CGU</Link>
            <Link to="/politique-confidentialite">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
