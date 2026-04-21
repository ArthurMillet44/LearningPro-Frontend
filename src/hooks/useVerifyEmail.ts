/**
 * Hook personnalisé pour la gestion de la vérification d'email
 */
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { resendVerificationEmail } from '../api/auth-api';

export const useVerifyEmail = () => {
  const location = useLocation();

  // Initialiser l'email depuis l'état de navigation avec une function initializer
  const [email] = useState<string>(() => {
    const state = location.state as { email?: string } | null;
    return state?.email || '';
  });

  /**
   * Gère le resend de l'email de vérification
   * @returns Promise pour gérer le chargement
   */
  const handleResendEmail = async (): Promise<void> => {
    if (!email) {
      throw new Error('Email non disponible');
    }

    const response = await resendVerificationEmail(email);

    if (!response.success) {
      throw new Error(response.message);
    }
  };

  return {
    email,
    handleResendEmail,
  };
};


