import { useState } from "react";
import type { FC } from "react";
import { Link } from "react-router-dom";
import MoodleInstructionsModal from "../MoodleInstructionsModal/MoodleInstructionsModal";
import styles from "./Footer.module.css";

const MOODLE_URL =
  import.meta.env.VITE_MOODLE_BASE_URL ||
  "https://app-fb0cb478-2d9b-47b3-b009-78034e38f968.cleverapps.io/";

const Footer: FC = () => {
  const [showMoodleInstructions, setShowMoodleInstructions] = useState(false);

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
              Le digital learning au service de ceux qui transmettent.
            </p>
          </div>

          <div>
            <p className={styles.colTitle}>Navigation</p>
            <ul className={styles.linkList}>
              <li>
                <Link to="/">Accueil</Link>
              </li>
              <li>
                <Link to="/formations">Formations</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Compte</p>
            <ul className={styles.linkList}>
              <li>
                <Link to="/login">Connexion</Link>
              </li>
              <li>
                <Link to="/signup">S'inscrire</Link>
              </li>
              <li>
                <Link to="/profile">Mon espace personnel</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.colTitle}>Formations</p>
            <ul className={styles.linkList}>
              <li>
                <a href={MOODLE_URL} target="_blank" rel="noopener noreferrer">
                  Accéder à Moodle
                </a>
              </li>
              <li>
                <button
                  className={styles.footerBtn}
                  onClick={() => setShowMoodleInstructions(true)}
                >
                  Accès aux cours après achat
                </button>
              </li>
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
      <MoodleInstructionsModal
        isOpen={showMoodleInstructions}
        onClose={() => setShowMoodleInstructions(false)}
        moodleUrl={MOODLE_URL}
      />
    </footer>
  );
};

export default Footer;
