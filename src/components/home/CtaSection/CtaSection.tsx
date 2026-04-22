import type { FC } from "react";
import LinkButton from "../../common/LinkButton/LinkButton";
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
          <LinkButton to="/contact" variant="primary" size="lg">
            Prendre contact
          </LinkButton>
          <LinkButton to="/signup" variant="outline" size="lg">
            Créer un compte
          </LinkButton>
        </div>
      </div>
    </div>
  </section>
);

export default CtaSection;
