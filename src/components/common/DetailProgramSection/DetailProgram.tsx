import { CircleCheck } from "lucide-react";
import styles from "./BulletSection.module.css";

interface Props {
  title: string;
  bullets: string[];
}

const BulletSection = ({ title, bullets }: Props) => (
  <div className={styles.block}>
    <h2 className={styles.title}>{title}</h2>
    <ul className={styles.list}>
      {bullets.map((bullet, i) => (
        <li key={i} className={styles.item}>
          <CircleCheck size={18} className={styles.icon} />
          {bullet}
        </li>
      ))}
    </ul>
  </div>
);

export default BulletSection;
