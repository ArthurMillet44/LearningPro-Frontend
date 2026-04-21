import type { FC } from "react";
import { Link } from "react-router-dom";
import styles from "./CtaSection.module.css";

const CtaSection: FC = () => (
  <section className={styles.cta}>
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>
          Prêt à transformer votre dispositif de formation ?
        </h2>
        <p className={styles.subtitle}>
          Échangeons pour comprendre vos enjeux et identifier les leviers les plus pertinents.
        </p>
        <div className={styles.btns}>
          <Link to="/contact" className={styles.btnPrimary}>
            Prendre contact
          </Link>
          <Link to="/signup" className={styles.btnOutline}>
            Créer un compte
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default CtaSection;
