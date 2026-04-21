import { useMemo } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import { useCourses } from "../../../hooks/useCourses";
import { useAuth } from "../../../hooks/use-auth";
import type { Course } from "../../../types/course";
import { addCartItem } from "../../../api/cart-api";
import LoadingScreen from "../../../components/common/LoadingScreen/LoadingScreen";
import HeroSection from "../../../components/common/HeroSection/HeroSection";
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

  const handleInscription = async () => {
    if (!course) return;
    if (!isAuthenticated) {
      navigate("/login", { state: { from: location } });
      return;
    }
    const resp = await addCartItem(course.moodleCourseId);
    if (resp.success) {
      navigate("/cart");
    } else {
      alert(resp.message || "Impossible d'ajouter au panier");
    }
  };

  if (loading) return <LoadingScreen text="Chargement de la formation…" />;

  if (!course) {
    return (
      <div className={styles.notFound}>
        <p className={styles.notFoundCode}>404</p>
        <h1 className={styles.notFoundTitle}>Formation introuvable</h1>
        <p className={styles.notFoundDesc}>
          Cette formation n'existe pas ou n'est plus disponible.
        </p>
        <Link to="/formations" className={styles.notFoundLink}>
          ← Retour aux formations
        </Link>
      </div>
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
      <div className={styles.breadcrumb}>
        <div className={styles.container}>
          <Link to="/formations" className={styles.breadcrumbLink}>
            <ArrowLeft size={14} />
            Formations
          </Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span className={styles.breadcrumbCurrent}>{course.title}</span>
        </div>
      </div>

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

      <section className={styles.body}>
        <div className={styles.container}>
          <div className={styles.bodyGrid}>
            <div className={styles.mainCol}>
              {mainSections.length > 0 ? (
                mainSections.map((s) => (
                  <ContentSection key={s.title} title={s.title} text={s.text} />
                ))
              ) : (
                <p className={styles.emptyContent}>
                  Le détail de cette formation sera disponible prochainement.
                </p>
              )}
            </div>

            <aside className={styles.sideCol}>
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
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
