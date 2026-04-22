import type { FC } from "react";
import styles from "./PracticalRow.module.css";

interface PracticalRowProps {
  label: string;
  value: string;
}

const PracticalRow: FC<PracticalRowProps> = ({ label, value }) => (
  <div className={styles.row}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </div>
);

export default PracticalRow;
