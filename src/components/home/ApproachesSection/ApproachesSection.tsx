import type { FC } from "react";
import { HeartHandshake, Lightbulb, Wand2 } from "lucide-react";
import styles from "./ApproachesSection.module.css";

const approaches = [
  {
    icon: HeartHandshake,
    title: "Approche humaine",
    text: "L'apprenant au cœur de chaque dispositif. Nous concevons des expériences qui respectent les rythmes, les profils et les motivations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation pédagogique",
    text: "IA générative, serious games, immersive learning : nous testons et intégrons ce qui produit un vrai impact, jamais l'innovation pour l'innovation.",
  },
  {
    icon: Wand2,
    title: "Approche sur-mesure",
    text: "Pas de catalogue figé : chaque parcours est calibré sur vos enjeux, votre culture et vos contraintes opérationnelles.",
  },
];

const ApproachesSection: FC = () => (
  <section className={styles.approaches}>
    <div className={styles.container}>
      <p className={styles.eyebrow}>Notre approche</p>
      <h2 className={styles.title}>
        Trois convictions qui guident chacun de nos accompagnements.
      </h2>
      <div className={styles.grid}>
        {approaches.map((a) => (
          <div key={a.title} className={styles.card}>
            <div className={styles.iconBox}>
              <a.icon size={20} />
            </div>
            <h3 className={styles.cardTitle}>{a.title}</h3>
            <p className={styles.cardText}>{a.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ApproachesSection;
