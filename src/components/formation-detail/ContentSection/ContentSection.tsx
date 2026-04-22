import type { FC } from "react";
import styles from "./ContentSection.module.css";

interface ContentSectionProps {
  title: string;
  text: string;
}

const ContentSection: FC<ContentSectionProps> = ({ title, text }) => {
  const parts = text.split(/(?<=[.?!])\s+/);
  return (
    <div className={styles.block}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.text}>
        {parts.map((p, i) => (
          <span key={i} className={styles.sentence}>{p}</span>
        ))}
      </div>
    </div>
  );
};

export default ContentSection;
