/**
 * Utilitaires de validation pour le formulaire de connexion
 */

import type { ValidationErrors, LoginCredentials } from '../types/auth';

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
 * Vérifie si le formulaire a des erreurs
 */
export const hasValidationErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};
