import type { FC } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import LinkButton from "../../common/LinkButton/LinkButton";
import heroImg from "../../../assets/hero-pedagogy.jpg";
import styles from "./HeroSection.module.css";

const badges = ["Qualiopi certifié", "Finançable OPCO", "Présentiel & distanciel"];

const HeroSection: FC = () => (
  <section className={styles.hero}>
    <div className={styles.container}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Ingénierie pédagogique</span>
          <h1 className={styles.title}>
            Concevez des formations qui <em>transforment</em>.
          </h1>
          <p className={styles.subtitle}>
            LearningPro accompagne les organisations exigeantes dans la conception de
            dispositifs d'apprentissage à fort impact. Méthode, pédagogie, mesure des résultats.
          </p>
          <div className={styles.ctas}>
            <LinkButton to="/formations" variant="primary" size="lg">
              Découvrir nos formations <ArrowRight size={16} />
            </LinkButton>
            <LinkButton to="/contact" variant="outline" size="lg">
              Parler à un expert
            </LinkButton>
          </div>
          <ul className={styles.badges}>
            {badges.map((b) => (
              <li key={b} className={styles.badge}>
                <CheckCircle2 size={16} className={styles.badgeIcon} />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.imageWrapper}>
          <div className={styles.imageGlow} />
          <img
            src={heroImg}
            alt="Ingénierie pédagogique — LearningPro"
            className={styles.image}
            width={800}
            height={600}
          />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
