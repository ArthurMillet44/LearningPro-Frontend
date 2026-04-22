import type { FC } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Users, CheckCircle2, ArrowRight } from "lucide-react";
import styles from "./PillarsSection.module.css";

const pillars = [
  {
    icon: BookOpen,
    eyebrow: "Formations",
    title: "Des parcours certifiants pour des formations digitales performantes.",
    text: "Nos parcours certifiants vous donnent les compétences pour concevoir, animer et piloter des formations digitales performantes. De la maîtrise des outils à la conception pédagogique, développez des compétences immédiatement opérationnelles.",
    bullets: [
      "Les outils numériques incontournables du digital learning",
      "La scénarisation pédagogique engageante",
      "L'animation de formations",
      "La création de contenus interactifs et impactants",
    ],
    cta: { to: "/formations" as const, label: "Voir les formations" },
  },
  {
    icon: Users,
    eyebrow: "Animations",
    title: "Un moment unique alliant cohésion d'équipe et montée en compétences.",
    text: "Offrez à vos collaborateurs un moment unique alliant cohésion d'équipe et montée en compétences. Nos animations interactives permettent à vos équipes d'explorer ensemble, de manière ludique et engageante, les grandes thématiques qui façonnent notre société.",
    bullets: [
      "Formats interactifs et immersifs",
      "Sur site ou en distanciel",
      "Sujets sociétaux & métiers",
      "Débrief et plan d'action",
    ],
    cta: { to: "/contact" as const, label: "Organiser une animation" },
  },
];

const PillarsSection: FC = () => (
  <section className={styles.pillars}>
    <div className={styles.container}>
      <p className={styles.eyebrow}>Nos expertises</p>
      <h2 className={styles.title}>Deux leviers pour faire grandir vos équipes.</h2>
      <div className={styles.grid}>
        {pillars.map((p) => (
          <article key={p.eyebrow} className={styles.card}>
            <div className={styles.iconBox}>
              <p.icon size={20} />
            </div>
            <p className={styles.cardEyebrow}>{p.eyebrow}</p>
            <h3 className={styles.cardTitle}>{p.title}</h3>
            <p className={styles.cardText}>{p.text}</p>
            <ul className={styles.bullets}>
              {p.bullets.map((b) => (
                <li key={b} className={styles.bullet}>
                  <CheckCircle2 size={16} className={styles.bulletIcon} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className={styles.cta}>
              <Link to={p.cta.to} className={styles.ctaLink}>
                {p.cta.label} <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsSection;
