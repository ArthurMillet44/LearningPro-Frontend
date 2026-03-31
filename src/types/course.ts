/**
 * Types pour les formations/cours
 */

/**
 * Interface représentant une formation
 */
export interface Course {
  moodleCourseId: number;
  title: string;
  price: string;
  objectives: string | null;
  duration: string | null;
  targetAudience: string | null;
  prerequisites: string | null;
  teachingMethod: string | null;
  teachingTeam: string | null;
  accessibilityInfo: string | null;
  courseVersion: string | null;
  certificateDelivered: string | null;
  evaluationMethod: string | null;
  isActive: boolean;
}

/**
 * Réponse API pour la liste des cours
 */
export interface CoursesResponse {
  courses: Course[];
  total: number;
}
