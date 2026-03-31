import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCourses } from "../../../hooks/useCourses";
import type { Course } from "../../../types/course";
import Button from "../../../components/common/Button/Button";
import TabPanel from "../../../components/common/TabPanel/TabPanel";
import PageHeader from "../../../components/common/PageHeader/PageHeader";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import { addCartItem } from "../../../api/cart-api";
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

function TargetAudienceTabs({ course, moodleCourseId }: { course?: Course; moodleCourseId?: number }) {
  const navigate = useNavigate();
  const [addStatus, setAddStatus] = useState<"idle" | "loading" | "success" | "already" | "error">("idle");

  const handleAddToCart = async () => {
    if (!moodleCourseId) return;
    setAddStatus("loading");
    const response = await addCartItem(moodleCourseId);
    const withStatus = response as typeof response & { _status?: number };
    if (withStatus._status === 401 || withStatus._status === 403) {
      navigate("/login");
      return;
    }
    if (withStatus._status === 409) {
      setAddStatus("already");
      return;
    }
    if (!response.success) {
      setAddStatus("error");
      return;
    }
    setAddStatus("success");
  };

  const buttonLabel = () => {
    if (addStatus === "loading") return "Ajout en cours…";
    if (addStatus === "success") return "Ajouté au panier !";
    if (addStatus === "already") return "Déjà dans le panier";
    return "S'inscrire à la formation";
  };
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
          onClick={handleAddToCart}
          disabled={addStatus === "loading" || addStatus === "success" || addStatus === "already"}
          isLoading={addStatus === "loading"}
        >
          {buttonLabel()}
        </Button>
        {addStatus === "error" && (
          <p className={styles.cartError}>Une erreur est survenue. Veuillez réessayer.</p>
        )}
        {addStatus === "success" && (
          <a href="/cart" className={styles.cartLink}>Voir mon panier →</a>
        )}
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
      <TargetAudienceTabs course={course} moodleCourseId={course?.moodleCourseId} />
    </main>
  );
}
