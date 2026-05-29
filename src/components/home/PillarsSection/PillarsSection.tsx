import type { FC, ReactNode } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Users, CheckCircle2, ArrowRight } from "lucide-react";
import styles from "./PillarsSection.module.css";

interface Pillar {
  icon: FC<{ size: number }>;
  eyebrow: string;
  title: string;
  text: ReactNode;
  bullets: ReactNode[];
  cta: { to: "/formations" | "/contact"; label: string };
}

const pillars: Pillar[] = [
  {
    icon: BookOpen,
    eyebrow: "Formations",
    title: "Maîtrisez l'art du Digital Learning avec nos parcours certifiants",
    text: <>Nos parcours vous offrent les clés pour <strong>concevoir, animer et piloter</strong> des dispositifs innovants. De l'ingénierie pédagogique à la maîtrise technique, acquérez des compétences immédiatement exploitables pour créer des expériences d'apprentissage qui marquent les esprits.</>,
    bullets: [
      <><strong>Dominer</strong> les outils incontournables du Digital Learning.</>,
      <><strong>Exceller</strong> en ingénierie et conception pédagogique.</>,
      <><strong>Maîtriser</strong> l'art de l'animation pour engager vos apprenants.</>,
      <><strong>Créer</strong> des contenus interactifs, modernes et mémorables.</>,
    ],
    cta: { to: "/formations" as const, label: "Voir les formations" },
  },
  {
    icon: Users,
    eyebrow: "Animations",
    title: "Plus qu'une animation, un catalyseur de performance collective.",
    text: <>Nos animations interactives offrent à vos collaborateurs une parenthèse stimulante où la <strong>cohésion</strong> rencontre la <strong>montée en compétences</strong>. Ensemble, explorez les enjeux qui façonnent notre société de manière ludique et participative.</>,
    bullets: [
      <><strong>Formats immersifs</strong> pour une implication totale.</>,
      <><strong>Sur mesure</strong> : sur site ou en distanciel selon vos besoins.</>,
      <><strong>Expertise</strong> sur les sujets sociétaux et l'évolution des métiers.</>,
      <><strong>Impact durable</strong> grâce à un débriefing et un plan d'action concret.</>,
    ],
    cta: { to: "/contact" as const, label: "Organiser une animation" },
  },
];

const PillarsSection: FC = () => (
  <section className={styles.pillars}>
    <div className={styles.container}>
      <p className={styles.eyebrow}>Nos expertises</p>
      <h2 className={styles.title}>Deux leviers pour développer vos compétences et faire du digital votre force.</h2>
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
              {p.bullets.map((b, i) => (
                <li key={i} className={styles.bullet}>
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
