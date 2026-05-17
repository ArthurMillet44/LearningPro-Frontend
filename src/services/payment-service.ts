import { API_BASE_URL } from '../config/api-config';
import { refreshTokens } from './auth-service';

export const createCheckoutSession = async (courses: { moodleCourseId: number; price: number }[]): Promise<string | null> => {
  try {
    let response = await fetch(`${API_BASE_URL}/api/payments/create-checkout-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ courses }),
    });

    if (response.status === 401) {
      // Token might be expired, try to refresh
      const refreshed = await refreshTokens();
      if (refreshed) {
        response = await fetch(`${API_BASE_URL}/api/payments/create-checkout-session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ courses }),
        });
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data.url;
  } catch (error) {
    console.error("Erreur lors de la création de la session Stripe:", error);
    return null;
  }
};
