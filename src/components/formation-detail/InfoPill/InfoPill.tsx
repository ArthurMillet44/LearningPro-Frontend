import type { FC } from "react";
import styles from "./InfoPill.module.css";

interface InfoPillProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const InfoPill: FC<InfoPillProps> = ({ icon: Icon, label }) => (
  <span className={styles.pill}>
    <Icon className={styles.icon} />
    {label}
  </span>
);

export default InfoPill;
