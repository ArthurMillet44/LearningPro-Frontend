/**
 * Hook personnalisé pour la gestion des formations
 */

import { useState, useEffect } from "react";
import type { Course } from "../types/course";
import { getActiveCourses } from "../api/courses-api";

/**
 * Interface pour l'état retourné par le hook useCourses
 */
interface UseCoursesResult {
  courses: Course[];
  loading: boolean;
  error: Error | null;
}

/**
 * Hook personnalisé pour récupérer la liste des cours actifs
 * @returns État des cours (liste, chargement, erreur)
 */
export const useCourses = (): UseCoursesResult => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getActiveCourses();
        setCourses(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return { courses, loading, error };
};
