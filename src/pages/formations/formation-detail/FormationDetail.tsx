import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { useCourses } from "../../../hooks/useCourses";
import type { Course } from "../../../types/course";
import Button from "../../../components/common/Button/Button";
import TabPanel from "../../../components/common/TabPanel/TabPanel";
import PageHeader from "../../../components/common/PageHeader/PageHeader";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import styles from "./FormationDetail.module.css";

type Section = { label: string; field: keyof Course };

const SECTIONS: Section[] = [
  { label: "Objectifs", field: "objectives" },
  { label: "Public visé", field: "targetAudience" },
  { label: "Prérequis", field: "prerequisites" },
  { label: "Méthode pédagogique", field: "teachingMethod" },
  { label: "Équipe pédagogique", field: "teachingTeam" },
  { label: "Accessibilité", field: "accessibilityInfo" },
  { label: "Évaluation", field: "evaluationMethod" },
  { label: "Certification", field: "certificateDelivered" },
];

function TargetAudienceTabs({ course }: { course?: Course }) {
  const renderTextWithBreaks = (text?: string) => {
    if (!text) return "Information non disponible.";
    const parts = text.split(/(?<=[.?!])\s+/);
    return (
      <>
        {parts.map((p, i) => (
          <span key={i} className={styles.sentence}>
            {p}
          </span>
        ))}
      </>
    );
  };

  const tabs = SECTIONS.map((s) => ({
    label: s.label,
    content: course ? (
      <p className={styles.tabContentDesc}>
        {renderTextWithBreaks(
          (course[s.field] as string | undefined) ??
            "Information non disponible.",
        )}
      </p>
    ) : (
      <LoadingScreen text="Chargement..." />
    ),
  }));

  return (
    <section className={styles.section}>
      <TabPanel tabs={tabs} />
      <div className={styles.inscriptionCol}>
        <Button
          className={styles.inscriptionButton}
          variant="primary"
          size="large"
        >
          S'inscrire à la formation
        </Button>
      </div>
    </section>
  );
}

export default function Home() {
  const { id } = useParams();
  const { courses } = useCourses();

  const course = useMemo(() => {
    if (!id) return undefined;
    const parsed = Number(id);
    return courses.find((c: Course) => c.moodleCourseId === parsed);
  }, [id, courses]);

  return (
    <main className={styles.main}>
      <PageHeader
        title={course?.title ?? ""}
        subtitle={
          <div className={styles.badgesWrapper}>
            {course?.duration && (
              <span className={styles.badge}>{course.duration} heure(s)</span>
            )}
            {course?.price && (
              <span className={styles.badge}>{course.price} €</span>
            )}
            {course?.courseVersion && (
              <span className={styles.badge}>Version : {course.courseVersion}</span>
            )}
          </div>
        }
      />
      <TargetAudienceTabs course={course} />
    </main>
  );
}
