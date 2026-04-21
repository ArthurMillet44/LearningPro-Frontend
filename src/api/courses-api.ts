/**
 * API pour la gestion des formations/cours
 */

import type { Course } from "../types/course";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Récupère la liste des cours actifs depuis l'API
 * @returns Promise contenant la liste des cours actifs
 * @throws Error si la requête échoue
 */
export const getActiveCourses = async (): Promise<Course[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/courses/db/active`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    // L'API retourne un objet avec {success, message, total, courses}
    // On extrait uniquement le tableau courses
    return data.courses || [];
  } catch (error) {
    console.error("Erreur lors de la récupération des cours:", error);
    throw error;
  }
};
