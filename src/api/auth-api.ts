/**
 * Service API pour l'authentification et la vérification d'email
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Renvoie l'email de vérification à l'utilisateur
 * @param email - Email de l'utilisateur
 * @returns Réponse du serveur
 */
export const resendVerificationEmail = async (email: string): Promise<{ success: boolean; message: string }> => {
	try {
		const response = await fetch(`${API_BASE_URL}/api/auth/resend-verification`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({email}),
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

/**
 * Demande une réinitialisation de mot de passe
 * @param email - Email de l'utilisateur
 * @returns Réponse du serveur
 */
export const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
	try {
		const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({email}),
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
		const message = error instanceof Error ? error.message : 'Erreur lors de la demande de réinitialisation';
		return {
			success: false,
			message,
		};
	}
};

/**
 * Réinitialise le mot de passe avec un token valide
 * @param token - Token de réinitialisation
 * @param newPassword - Nouveau mot de passe
 * @returns Réponse du serveur
 */
export const resetPassword = async (token: string, newPassword: string): Promise<{
	success: boolean;
	message: string
}> => {
	try {
		const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({token, newPassword}),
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
		const message = error instanceof Error ? error.message : 'Erreur lors de la réinitialisation du mot de passe';
		return {
			success: false,
			message,
		};
	}
};

