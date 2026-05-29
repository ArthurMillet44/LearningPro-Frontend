import type { FC } from "react";
import { HeartHandshake, Lightbulb, Wand2 } from "lucide-react";
import styles from "./ApproachesSection.module.css";

const approaches = [
  {
    icon: HeartHandshake,
    title: "L'humain comme boussole",
    text: "Au-delà des outils, c'est la satisfaction de nos apprenants qui guide nos actions. Nous créons un environnement bienveillant pour transformer chaque apprentissage en une réussite personnelle et collective.",
  },
  {
    icon: Lightbulb,
    title: "Innover pour mieux transmettre",
    text: "IA générative, serious games, immersive learning... Nous sélectionnons les meilleures technologies pour garantir un ancrage mémoriel fort et un impact pédagogique durable.",
  },
  {
    icon: Wand2,
    title: "Vos enjeux, notre feuille de route",
    text: "Oubliez les catalogues figés. Nous co-construisons des parcours uniques qui épousent vos enjeux, vos contraintes terrain et vos objectifs de performance pour une efficacité maximale.",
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
