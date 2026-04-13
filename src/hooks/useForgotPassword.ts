/**
 * Hook personnalisé useForgotPassword
 * Gère la logique de demande de réinitialisation de mot de passe
 */

import {useCallback, useState} from 'react';
import {forgotPassword} from '../api/auth-api';
import {isValidEmail} from '../utils/validation-utils';

export const useForgotPassword = () => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);
	const [email, setEmail] = useState('');

	/**
	 * Demande une réinitialisation de mot de passe
	 */
	const submitForgotPassword = useCallback(async (emailInput: string) => {
		// Réinitialise les états
		setLoading(true);
		setError(null);
		setSuccess(false);

		// Validation email
		if (!emailInput || !isValidEmail(emailInput)) {
			setError('Veuillez entrer une adresse email valide');
			setLoading(false);
			return {
				success: false,
				error: 'Email invalide',
			};
		}

		try {
			const response = await forgotPassword(emailInput);

			if (response.success) {
				setSuccess(true);
				setError(null);
				setEmail(emailInput);
				return {
					success: true,
				};
			} else {
				setError(response.message);
				return {
					success: false,
					error: response.message,
				};
			}
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
			setError(errorMessage);
			return {
				success: false,
				error: errorMessage,
			};
		} finally {
			setLoading(false);
		}
	}, []);

	/**
	 * Efface les erreurs
	 */
	const clearError = useCallback(() => {
		setError(null);
	}, []);

	/**
	 * Réinitialise le formulaire
	 */
	const resetForm = useCallback(() => {
		setSuccess(false);
		setError(null);
		setEmail('');
	}, []);

	return {
		loading,
		error,
		success,
		email,
		submitForgotPassword,
		clearError,
		resetForm,
	};
};

