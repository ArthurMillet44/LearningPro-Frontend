/**
 * Utilitaires de validation pour le formulaire de connexion
 */

import type {LoginCredentials, SignupData, SignupValidationErrors, ValidationErrors,} from '../types/auth';

/**
 * Valide le format d'un email
 */
export const isValidEmail = (email: string): boolean => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
};

/**
 * Valide la force d'un mot de passe
 * Minimum 8 caractères
 */
export const isValidPassword = (password: string): boolean => {
	return password.length >= 8;
};

/**
 * Valide les champs du formulaire de connexion
 */
export const validateLoginForm = (credentials: LoginCredentials): ValidationErrors => {
	const errors: ValidationErrors = {};

	// Validation email
	if (!credentials.email) {
		errors.email = 'L\'email est requis';
	} else if (!isValidEmail(credentials.email)) {
		errors.email = 'Format d\'email invalide';
	}

	// Validation mot de passe
	if (!credentials.password) {
		errors.password = 'Le mot de passe est requis';
	} else if (!isValidPassword(credentials.password)) {
		errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
	}

	return errors;
};

/**
 * Valide les champs du formulaire d'inscription
 */
export const validateSignupForm = (data: SignupData): SignupValidationErrors => {
	const errors: SignupValidationErrors = {};

	if (!data.firstName) {
		errors.firstName = 'Le prénom est requis';
	}

	if (!data.lastName) {
		errors.lastName = 'Le nom est requis';
	}

	if (!data.email) {
		errors.email = 'L\'email est requis';
	} else if (!isValidEmail(data.email)) {
		errors.email = 'Format d\'email invalide';
	}

	if (!data.password) {
		errors.password = 'Le mot de passe est requis';
	} else if (!isValidPassword(data.password)) {
		errors.password = 'Le mot de passe doit contenir au moins 8 caractères';
	}

	if (!data.confirmPassword) {
		errors.confirmPassword = 'La confirmation du mot de passe est requise';
	} else if (data.password && data.confirmPassword !== data.password) {
		errors.confirmPassword = 'Les mots de passe ne correspondent pas';
	}

	if (!data.acceptTerms) {
		errors.acceptTerms = 'Vous devez accepter les conditions pour continuer';
	}

	return errors;
};

/**
 * Vérifie si le formulaire a des erreurs
 */
export const hasValidationErrors = (
	errors: Record<string, string | undefined>
): boolean => {
	return Object.values(errors).some(error => Boolean(error));
};

/**
 * Valide la force d'un mot de passe (pour reset)
 * Minimum 8 caractères, au moins 1 lettre et 1 chiffre
 */
export const isValidPasswordStrength = (password: string): boolean => {
	const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,128}$/;
	return passwordRegex.test(password);
};

/**
 * Valide les champs du formulaire de réinitialisation de mot de passe
 */
export const validateResetPasswordForm = (data: {
	newPassword: string;
	confirmPassword: string;
}): Record<string, string> => {
	const errors: Record<string, string> = {};

	// Validation nouveau mot de passe
	if (!data.newPassword) {
		errors.newPassword = 'Le mot de passe est requis';
	} else if (!isValidPasswordStrength(data.newPassword)) {
		errors.newPassword =
			'Le mot de passe doit contenir au moins 8 caractères, au moins 1 lettre et 1 chiffre';
	}

	// Validation confirmation mot de passe
	if (!data.confirmPassword) {
		errors.confirmPassword = 'Veuillez confirmer votre mot de passe';
	} else if (data.newPassword !== data.confirmPassword) {
		errors.confirmPassword = 'Les mots de passe ne correspondent pas';
	}

	return errors;
};

