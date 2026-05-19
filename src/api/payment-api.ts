import { authenticatedFetch } from "./auth-fetch-api";

export interface CreateCheckoutSessionRequest {
  courses: Array<{
    moodleCourseId: number;
    price: number;
  }>;
}

export interface CreateCheckoutSessionResponse {
  success: boolean;
  url?: string;
  message?: string;
}

/**
 * Crée une session de paiement Stripe pour les cours donnés
 */
export const createCheckoutSession = async (
  requestData: CreateCheckoutSessionRequest
): Promise<CreateCheckoutSessionResponse> => {
  try {
    const response = await authenticatedFetch("/api/payments/create-checkout-session", {
      method: "POST",
      body: JSON.stringify(requestData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur serveur (${response.status})`
      };
    }

    return await response.json();
  } catch (error: any) {
    console.error("Erreur de création de session Stripe:", error);
    return {
      success: false,
      message: error.message || "Erreur de connexion réseau lors de l'appel au serveur."
    };
  }
};
