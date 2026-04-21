/**
 * Types pour le formulaire de contact
 */

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  company?: string;
  jobTitle?: string;
  message: string;
  acceptTerms: boolean;
}

export interface ContactFormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  company?: string;
  jobTitle?: string;
  message?: string;
  acceptTerms?: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  data?: ContactFormData;
  errors?: ContactFormErrors;
}
