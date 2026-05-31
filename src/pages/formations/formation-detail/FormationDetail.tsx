import { useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Clock } from "lucide-react";
import { useCourses } from "../../../hooks/useCourses";
import { useAuth } from "../../../hooks/use-auth";
import type { Course } from "../../../types/course";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import HeroSection from "../../../components/common/HeroSection/HeroSection";
import DetailBreadcrumb from "../../../components/common/DetailNavbar/DetailNavbar";
import DetailPageLayout from "../../../components/common/DetailPageLayout/DetailPageLayout";
import DetailNotFound from "../../../components/common/DetailNotFound/DetailNotFound";
import InfoPill from "../../../components/formation-detail/InfoPill/InfoPill";
import PracticalRow from "../../../components/formation-detail/PracticalRow/PracticalRow";
import ContentSection from "../../../components/formation-detail/ContentSection/ContentSection";
import PurchaseCard from "../../../components/formation-detail/PurchaseCard/PurchaseCard";
import styles from "./FormationDetail.module.css";

export default function FormationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { courses, loading } = useCourses();
  const { isAuthenticated } = useAuth();

  const course = useMemo<Course | undefined>(() => {
    if (!id) return undefined;
    return courses.find((c) => c.moodleCourseId === Number(id));
  }, [id, courses]);

  const handleInscription = () => {
    if (!course) return;
    if (!isAuthenticated) {
      navigate("/login", { state: { from: location } });
      return;
    }
    navigate("/checkout", { state: { course } });
  };

  if (loading) return <LoadingScreen text="Chargement de la formation…" />;

  if (!course) {
    return (
      <DetailNotFound
        title="Formation introuvable"
        description="Cette formation n'existe pas ou n'est plus disponible."
        backTo="/formations"
        backLabel="Retour aux formations"
      />
    );
  }

  const mainSections = [
    { title: "Objectifs", text: course.objectives },
    { title: "Public visé", text: course.targetAudience },
    { title: "Méthode pédagogique", text: course.teachingMethod },
    { title: "Prérequis", text: course.prerequisites },
    { title: "Évaluation", text: course.evaluationMethod },
    { title: "Certification", text: course.certificateDelivered },
    { title: "Équipe pédagogique", text: course.teachingTeam },
    { title: "Accessibilité", text: course.accessibilityInfo },
  ].filter((s): s is { title: string; text: string } => Boolean(s.text));

  const heroDescription = course.objectives
    ? course.objectives.split(/(?<=[.?!])\s+/)[0]
    : "Découvrez le détail de cette formation.";

  return (
    <main>
      <DetailBreadcrumb
        backTo="/formations"
        backLabel="Formations"
        current={course.title}
      />

      <HeroSection
        eyebrow="Formation"
        title={course.title}
        description={heroDescription}
        borderBottom
        compact
        rightContent={
          <PurchaseCard
            price={course.price}
            onInscription={handleInscription}
          />
        }
        ctas={
          course.duration ? (
            <div className={styles.heroPills}>
              <InfoPill icon={Clock} label={`${course.duration} heures`} />
            </div>
          ) : undefined
        }
      />

      <DetailPageLayout
        main={
          mainSections.length > 0 ? (
            mainSections.map((s) => (
              <ContentSection key={s.title} title={s.title} text={s.text} />
            ))
          ) : (
            <p className={styles.emptyContent}>
              Le détail de cette formation sera disponible prochainement.
            </p>
          )
        }
        side={
          <>
            <h3 className={styles.sideTitle}>Informations pratiques</h3>
            {course.price && (
              <PracticalRow label="Prix" value={`${course.price} €`} />
            )}
            {course.duration && (
              <PracticalRow label="Durée(h)" value={course.duration} />
            )}
            {course.courseVersion && (
              <PracticalRow label="Version" value={course.courseVersion} />
            )}
          </>
        }
      />
    </main>
  );
}
