/**
 * Types pour la réinitialisation de mot de passe
 */

export interface ResetPasswordErrors {
	newPassword?: string;
	confirmPassword?: string;
	general?: string;
}