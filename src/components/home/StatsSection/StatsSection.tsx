import type { FC } from "react";
import styles from "./StatsSection.module.css";

const stats = [
  { value: "+3", label: "années d'expertise" },
  { value: "320", label: "parcours conçus" },
  { value: "98%", label: "taux de satisfaction" },
  { value: "30", label: "apprenants formés" },
];

const StatsSection: FC = () => (
  <section className={styles.stats}>
    <div className={styles.container}>
      <div className={styles.grid}>
        {stats.map((s) => (
          <div key={s.label}>
            <p className={styles.value}>{s.value}</p>
            <p className={styles.label}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
