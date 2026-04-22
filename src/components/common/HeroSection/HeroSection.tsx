import type { FC, ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  /** Image affichée dans la colonne droite */
  image?: string;
  imageAlt?: string;
  /** Contenu alternatif à l'image dans la colonne droite (ex: carte d'achat) */
  rightContent?: ReactNode;
  ctas?: ReactNode;
  badges?: string[];
  borderBottom?: boolean;
  compact?: boolean;
}

const HeroSection: FC<HeroSectionProps> = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  rightContent,
  ctas,
  badges,
  borderBottom = false,
  compact = false,
}) => (
  <section className={`${styles.hero} ${borderBottom ? styles.borderBottom : ""}`}>
    <div className={styles.container}>
      <div className={`${styles.inner} ${compact ? styles.compact : ""}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{description}</p>
          {ctas && <div className={styles.ctas}>{ctas}</div>}
          {badges && badges.length > 0 && (
            <ul className={styles.badges}>
              {badges.map((b) => (
                <li key={b} className={styles.badge}>
                  <CheckCircle2 size={16} className={styles.badgeIcon} />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>

        {rightContent ? (
          <div>{rightContent}</div>
        ) : image ? (
          <div className={styles.imageWrapper}>
            <div className={styles.imageGlow} />
            <img
              src={image}
              alt={imageAlt}
              className={styles.image}
              width={800}
              height={600}
            />
          </div>
        ) : null}
      </div>
    </div>
  </section>
);

export default HeroSection;
