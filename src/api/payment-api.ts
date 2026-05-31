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
 * Appelle l'API backend pour créer une session de paiement Stripe
 */
export async function createCheckoutSession(
  request: CreateCheckoutSessionRequest
): Promise<CreateCheckoutSessionResponse> {
  try {
    const response = await authenticatedFetch("/api/payments/create-checkout-session", {
      method: "POST",
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur serveur (${response.status})`
      };
    }

    return response.json();
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Une erreur réseau est survenue"
    };
  }
}
