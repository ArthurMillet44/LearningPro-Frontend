/**
 * Hook personnalisé useResetPassword
 * Gère la logique de réinitialisation du mot de passe
 */

import {useCallback, useState} from 'react';
import {resetPassword} from '../api/auth-api';
import {validateResetPasswordForm} from '../utils/validation-utils';

interface ResetPasswordFormData {
	newPassword: string;
	confirmPassword: string;
}

export const useResetPassword = () => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	/**
	 * Réinitialise le mot de passe
	 */
	const submitResetPassword = useCallback(
		async (token: string, formData: ResetPasswordFormData) => {
			// Réinitialise les états
			setLoading(true);
			setError(null);
			setSuccess(false);

			// Validation
			const validationErrors = validateResetPasswordForm(formData);
			if (Object.keys(validationErrors).length > 0) {
				setLoading(false);
				return {
					success: false,
					errors: validationErrors,
				};
			}

			try {
				const response = await resetPassword(token, formData.newPassword);

				if (response.success) {
					setSuccess(true);
					setError(null);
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
		},
		[]
	);

	/**
	 * Efface les erreurs
	 */
	const clearError = useCallback(() => {
		setError(null);
	}, []);

	return {
		loading,
		error,
		success,
		submitResetPassword,
		clearError,
	};
};


