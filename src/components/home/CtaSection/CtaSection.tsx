import type { FC } from "react";
import LinkButton from "../../common/LinkButton/LinkButton";
import styles from "./CtaSection.module.css";

const CtaSection: FC = () => (
  <section className={styles.cta}>
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>
          Parlons de votre prochain défi !
        </h2>
        <p className={styles.subtitle}>
          Formation, conseil ou création de contenus : nous activons les bons leviers pour transformer vos idées en expériences performantes.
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
