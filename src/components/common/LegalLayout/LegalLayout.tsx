import type { FC, ReactNode } from "react";
import styles from "./LegalLayout.module.css";

interface LegalLayoutProps {
  eyebrow?: string;
  title: string;
  lastUpdated?: string;
  children: ReactNode;
}

const LegalLayout: FC<LegalLayoutProps> = ({ eyebrow, title, lastUpdated, children }) => (
  <div>
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {lastUpdated && (
          <p className={styles.lastUpdated}>Dernière mise à jour le {lastUpdated}</p>
        )}
      </div>
    </section>

    <div className={styles.proseContainer}>
      <div className={styles.prose}>{children}</div>
    </div>
  </div>
);

export default LegalLayout;
