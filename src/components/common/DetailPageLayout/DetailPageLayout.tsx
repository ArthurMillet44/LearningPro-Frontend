import type { ReactNode } from "react";
import styles from "./DetailPageLayout.module.css";

interface Props {
  main: ReactNode;
  side: ReactNode;
}

const DetailPageLayout = ({ main, side }: Props) => (
  <section className={styles.body}>
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.mainCol}>{main}</div>
        <aside className={styles.sideCol}>{side}</aside>
      </div>
    </div>
  </section>
);

export default DetailPageLayout;
