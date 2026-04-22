import type { FC } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Course } from "../../../types/course";
import styles from "./FeaturedSection.module.css";

interface FeaturedSectionProps {
  courses: Course[];
  loading: boolean;
}

const FeaturedSection: FC<FeaturedSectionProps> = ({ courses, loading }) => {
  const featured = courses.slice(0, 3);

  return (
    <section className={styles.featured}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>À l'affiche</p>
            <h2 className={styles.title}>Nos formations phares</h2>
          </div>
          <Link to="/formations" className={styles.seeAll}>
            Voir tout le catalogue <ArrowRight size={16} />
          </Link>
        </div>

        <div className={styles.grid}>
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.skeletonCard}>
                <div className={`${styles.skeleton} ${styles.skeletonTag}`} />
                <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
                <div className={`${styles.skeleton} ${styles.skeletonText}`} />
                <div className={`${styles.skeleton} ${styles.skeletonText2}`} />
              </div>
            ))
          ) : featured.length > 0 ? (
            featured.map((course) => (
              <Link
                key={course.moodleCourseId}
                to={`/formations/${course.moodleCourseId}`}
                className={styles.card}
              >
                <div className={styles.meta}>
                  {course.duration && (
                    <span className={styles.tag}>{`${course.duration} heures`}</span>
                  )}
                  {course.targetAudience && (
                    <span className={styles.level}>{course.targetAudience}</span>
                  )}
                </div>
                <h3 className={styles.cardTitle}>{course.title}</h3>
                {course.objectives && (
                  <p className={styles.desc}>{course.objectives}</p>
                )}
                <div className={styles.footer}>
                  <span className={styles.price}>
                    {parseFloat(course.price).toLocaleString("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      minimumFractionDigits: 0,
                    })}
                  </span>
                  <span className={styles.link}>En savoir plus →</span>
                </div>
              </Link>
            ))
          ) : (
            <p className={styles.empty}>Aucune formation disponible pour le moment.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
