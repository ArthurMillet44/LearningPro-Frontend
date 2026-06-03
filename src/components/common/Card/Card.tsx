import type { FC } from "react";
import { Clock, ArrowRight } from "lucide-react";
import styles from "./Card.module.css";

interface CourseCardProps {
  title: string;
  price: string;
  duration?: string | null;
  targetAudience?: string | null;
  badge?: string;
  onNavigate: () => void;
}

const Card: FC<CourseCardProps> = ({
  title,
  price,
  duration,
  targetAudience,
  badge = "Formation",
  onNavigate,
}) => {
  return (
    <article className={styles.card}>
      {/* Zone visuelle */}
      <div className={styles.visual}>
        <span className={styles.initial}>{title.charAt(0)}</span>
        <span className={styles.badge}>{badge}</span>
      </div>

      {/* Contenu */}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        {targetAudience && (
          <p className={styles.description}>{targetAudience}</p>
        )}

        <ul className={styles.meta}>
          {duration && (
            <li className={styles.metaItem}>
              <Clock className={styles.metaIcon} />
              <span>Durée : {duration}</span>
            </li>
          )}
        </ul>

        <div className={styles.footer}>
          <span className={styles.price}>{price}</span>
          <button className={styles.cta} onClick={onNavigate}>
            En savoir plus
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default Card;
