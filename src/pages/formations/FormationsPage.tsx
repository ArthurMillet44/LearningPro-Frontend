/**
 * Page d'affichage des formations disponibles
 */

import type { FC } from "react";
import { useNavigate } from "react-router-dom";
import { useCourses } from "../../hooks/useCourses";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import ContentSection from "../../components/common/ContentSection/ContentSection";
import Carousel from "../../components/common/Carousel/Carousel";
import LoadingScreen from "../../components/common/LoadingScreen/LoadingScreen";
import Card from "../../components/common/Card/Card";
import styles from "./FormationsPage.module.css";

/**
 * Composant page des formations
 * Affiche la liste des formations actives dans un carousel
 */
const FormationsPage: FC = () => {
  const { courses, loading, error } = useCourses();

  const navigate = useNavigate();

  // Créer les items (title + contenu) pour le carousel afin d'activer la recherche
  const courseCards = courses.map((course) => ({
    title: course.title,
    content: (
      <Card
        key={course.moodleCourseId}
        className={styles.courseCard}
        showPremiumBadge={true}
        onClick={() => navigate(`/formations/${course.moodleCourseId}`)}
      >
        {/* Titre */}
        <h3 className={styles.courseTitle}>{course.title}</h3>
      </Card>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Nos Formations"
        subtitle="Découvrez notre catalogue de formations"
      />

      <ContentSection maxWidth="wide">
        {loading && <LoadingScreen text={"Chargement des formations..."} />}

        {error && (
          <p style={{ color: "red", textAlign: "center", fontSize: "1.2rem" }}>
            Erreur lors du chargement des formations: {error.message}
          </p>
        )}

        {!loading && !error && courses.length === 0 && (
          <p style={{ textAlign: "center", fontSize: "1.2rem" }}>
            Aucune formation disponible pour le moment.
          </p>
        )}

        {!loading && !error && courses.length > 0 && (
          <Carousel items={courseCards} />
        )}
      </ContentSection>
    </div>
  );
};

export default FormationsPage;
