/**
 * Service API pour les demandes de contact
 */
import type {ContactFormData, ContactSubmissionResponse} from '../types/contact';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Soumet le formulaire de contact au serveur
 * @param formData - Données du formulaire
 * @returns Réponse du serveur
 */
export const submitContactForm = async (
  formData: ContactFormData
): Promise<ContactSubmissionResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur HTTP: ${response.status}`,
        errors: errorData.errors,
      };
    }

    return await response.json();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur lors de la soumission';
    return {
      success: false,
      message,
    };
  }
};

