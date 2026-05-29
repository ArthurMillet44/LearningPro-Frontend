/**
 * Utilitaires de validation pour le formulaire de connexion
 */

import type {LoginCredentials, SignupData, SignupValidationErrors, ValidationErrors,} from '../types/auth';
import type {
	ChangePasswordErrors,
	ChangePasswordFormData,
	DeleteAccountErrors,
	DeleteAccountFormData,
	ProfileUpdateErrors,
	ProfileUpdateInput,
} from '../types/profile';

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

/**
 * Valide le format d'un numero de telephone.
 */
export const isValidPhone = (phone: string): boolean => {
	const phoneRegex = /^\+?[0-9().\s-]{6,20}$/;
	return phoneRegex.test(phone);
};

/**
 * Valide les champs du formulaire de profil.
 */
export const validateProfileUpdateForm = (
	data: ProfileUpdateInput,
): ProfileUpdateErrors => {
	const errors: ProfileUpdateErrors = {};
	const firstName = data.firstName.trim();
	const lastName = data.lastName.trim();
	const phone = (data.phone ?? '').trim();
	const address = (data.address ?? '').trim();

	if (!firstName) {
		errors.firstName = 'Le prenom est requis';
	} else if (firstName.length > 50) {
		errors.firstName = 'Le prenom ne doit pas depasser 50 caracteres';
	}

	if (!lastName) {
		errors.lastName = 'Le nom est requis';
	} else if (lastName.length > 50) {
		errors.lastName = 'Le nom ne doit pas depasser 50 caracteres';
	}

	if (phone.length > 0 && !isValidPhone(phone)) {
		errors.phone = 'Le format du telephone est invalide';
	}

	if (address.length > 255) {
		errors.address = 'L\'adresse ne doit pas depasser 255 caracteres';
	}

	return errors;
};

/**
 * Valide le changement de mot de passe d'un utilisateur connecte.
 */
export const validateChangePasswordForm = (
	data: ChangePasswordFormData,
): ChangePasswordErrors => {
	const errors: ChangePasswordErrors = {};

	if (!data.currentPassword) {
		errors.currentPassword = 'Le mot de passe actuel est requis';
	}

	if (!data.newPassword) {
		errors.newPassword = 'Le nouveau mot de passe est requis';
	} else if (!isValidPasswordStrength(data.newPassword)) {
		errors.newPassword =
			'Le mot de passe doit contenir au moins 8 caracteres, au moins 1 lettre et 1 chiffre';
	}

	if (data.currentPassword && data.newPassword && data.currentPassword === data.newPassword) {
		errors.newPassword = 'Le nouveau mot de passe doit etre different de l\'ancien';
	}

	if (!data.confirmPassword) {
		errors.confirmPassword = 'Veuillez confirmer le nouveau mot de passe';
	} else if (data.confirmPassword !== data.newPassword) {
		errors.confirmPassword = 'Les mots de passe ne correspondent pas';
	}

	return errors;
};

/**
 * Valide le formulaire de suppression du compte.
 */
export const validateDeleteAccountForm = (
	data: DeleteAccountFormData,
): DeleteAccountErrors => {
	const errors: DeleteAccountErrors = {};

	if (!data.password) {
		errors.password = 'Le mot de passe est requis';
	}

	if (data.confirmationText.trim().toUpperCase() !== 'SUPPRIMER') {
		errors.confirmationText = 'Veuillez saisir SUPPRIMER pour confirmer';
	}

	return errors;
};

