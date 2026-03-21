/**
 * Page d'affichage des formations disponibles
 */

import type { FC } from "react";
import { useCourses } from "../../hooks/useCourses";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import ContentSection from "../../components/common/ContentSection/ContentSection";

/**
 * Composant page des formations
 * Affiche la liste des formations actives récupérées depuis l'API
 */
const FormationsPage: FC = () => {
  const { courses, loading, error } = useCourses();

  return (
    <div>
      <PageHeader 
        title="Nos Formations" 
        subtitle="Découvrez notre catalogue de formations"
      />
      
      <ContentSection maxWidth="wide">
        {loading && <p>Chargement des formations...</p>}
        
        {error && (
          <p style={{ color: "red" }}>
            Erreur lors du chargement des formations: {error.message}
          </p>
        )}
        
        {!loading && !error && courses.length === 0 && (
          <p>Aucune formation disponible pour le moment.</p>
        )}
        
        {!loading && !error && courses.length > 0 && (
          <div>
            <h2>Formations disponibles ({courses.length})</h2>
            {courses.map((course) => (
              <div 
                key={course.moodleCourseId} 
                style={{ 
                  border: "1px solid #ddd", 
                  padding: "1rem", 
                  marginBottom: "1rem",
                  borderRadius: "8px"
                }}
              >
                <h3>{course.title}</h3>
                <p><strong>ID Moodle:</strong> {course.moodleCourseId}</p>
                <p><strong>Prix:</strong> {course.price}€</p>
                {course.objectives && (
                  <p><strong>Objectifs:</strong> {course.objectives}</p>
                )}
                {course.duration && (
                  <p><strong>Durée:</strong> {course.duration}</p>
                )}
                {course.targetAudience && (
                  <p><strong>Public cible:</strong> {course.targetAudience}</p>
                )}
                {course.prerequisites && (
                  <p><strong>Prérequis:</strong> {course.prerequisites}</p>
                )}
                {course.teachingMethod && (
                  <p><strong>Méthode pédagogique:</strong> {course.teachingMethod}</p>
                )}
                {course.teachingTeam && (
                  <p><strong>Équipe pédagogique:</strong> {course.teachingTeam}</p>
                )}
                {course.accessibilityInfo && (
                  <p><strong>Accessibilité:</strong> {course.accessibilityInfo}</p>
                )}
                {course.courseVersion && (
                  <p><strong>Version du cours:</strong> {course.courseVersion}</p>
                )}
                {course.certificateDelivered && (
                  <p><strong>Certificat délivré:</strong> {course.certificateDelivered}</p>
                )}
                {course.evaluationMethod && (
                  <p><strong>Méthode d'évaluation:</strong> {course.evaluationMethod}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </ContentSection>
    </div>
  );
};

export default FormationsPage;
