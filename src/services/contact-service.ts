/**
 * Service de validation pour le formulaire de contact
 */
import type { ContactFormData, ContactFormErrors } from '../types/contact';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s+().-]{10,}$/;

/**
 * Valide les données du formulaire de contact
 * @param formData - Données à valider
 * @returns Objet des erreurs (vide si valide)
 */
export const validateContactForm = (formData: ContactFormData): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  // Validation du prénom
  if (!formData.firstName?.trim()) {
    errors.firstName = 'Le prénom est requis';
  } else if (formData.firstName.length < 2) {
    errors.firstName = 'Le prénom doit contenir au moins 2 caractères';
  }

  // Validation du nom
  if (!formData.lastName?.trim()) {
    errors.lastName = 'Le nom est requis';
  } else if (formData.lastName.length < 2) {
    errors.lastName = 'Le nom doit contenir au moins 2 caractères';
  }

  // Validation de l'email
  if (!formData.email?.trim()) {
    errors.email = "L'email est requis";
  } else if (!EMAIL_REGEX.test(formData.email)) {
    errors.email = "L'email n'est pas valide";
  }

  // Validation du téléphone (optionnel si fourni)
  if (formData.phone?.trim() && !PHONE_REGEX.test(formData.phone)) {
    errors.phone = 'Le numéro de téléphone n\'est pas valide';
  }

  // Validation du sujet
  if (!formData.subject?.trim()) {
    errors.subject = 'Le sujet est requis';
  } else if (formData.subject.length < 5) {
    errors.subject = 'Le sujet doit contenir au moins 5 caractères';
  }

  // Validation du message
  if (!formData.message?.trim()) {
    errors.message = 'Le message est requis';
  } else if (formData.message.length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères';
  }

  // Validation de l'acceptation des conditions
  if (!formData.acceptTerms) {
    errors.acceptTerms = 'Vous devez accepter les conditions de traitement des données';
  }

  return errors;
};
