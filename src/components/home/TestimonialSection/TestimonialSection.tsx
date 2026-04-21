import type { FC } from "react";
import { Quote } from "lucide-react";
import styles from "./TestimonialSection.module.css";

const TestimonialSection: FC = () => (
  <section className={styles.testimonial}>
    <div className={styles.container}>
      <div className={styles.card}>
        <Quote size={96} className={styles.quoteIcon} />
        <p className={styles.quote}>
          « LearningPro a redessiné notre programme onboarding. En 6 mois, le temps de
          montée en compétences de nos nouveaux collaborateurs a chuté de 40%. »
        </p>
        <div className={styles.author}>
          <div className={styles.avatar} />
          <div>
            <p className={styles.name}>Sophie Martin</p>
            <p className={styles.role}>Directrice L&D, Groupe Helios</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default TestimonialSection;
