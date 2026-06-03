import type { Animation } from "../types/animation";
import { API_BASE_URL } from "../config/api-config";

export const getAnimations = async (): Promise<Animation[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/animations`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data.animations || [];
  } catch (error) {
    console.error("Erreur lors de la récupération des animations:", error);
    throw error;
  }
};
