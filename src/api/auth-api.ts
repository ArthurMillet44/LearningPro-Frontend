/**
 * Service API pour l'authentification et la vérification d'email
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Renvoie l'email de vérification à l'utilisateur
 * @param email - Email de l'utilisateur
 * @returns Réponse du serveur
 */
export const resendVerificationEmail = async (email: string): Promise<{success: boolean; message: string}> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/resend-verification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur HTTP: ${response.status}`,
      };
    }

    return await response.json();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur lors du renvoi de l\'email';
    return {
      success: false,
      message,
    };
  }
};

