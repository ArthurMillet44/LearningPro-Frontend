/**
 * Hook personnalisé pour gérer le formulaire de contact
 */
import { useState, useCallback } from 'react';
import type { ContactFormData, ContactFormErrors } from '../types/contact';
import { validateContactForm } from '../services/contact-service';
import { submitContactForm } from '../api/contact-api';
import * as React from "react";

interface UseContactFormReturn {
  formData: ContactFormData;
  errors: ContactFormErrors;
  isLoading: boolean;
  isSubmitted: boolean;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  handleCheckboxChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  resetForm: () => void;
}

const initialFormData: ContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  company: '',
  jobTitle: '',
  message: '',
  acceptTerms: false,
};

/**
 * Hook pour gérer l'état et la soumission du formulaire de contact
 * @returns État et handlers du formulaire
 */
export const useContactForm = (): UseContactFormReturn => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
      // Effacer l'erreur du champ lors de la modification
      if (errors[name as keyof ContactFormErrors]) {
        setErrors(prev => ({
          ...prev,
          [name]: undefined,
        }));
      }
    },
    [errors]
  );

  const handleCheckboxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, checked } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: checked,
      }));
      // Effacer l'erreur du champ
      if (errors[name as keyof ContactFormErrors]) {
        setErrors(prev => ({
          ...prev,
          [name]: undefined,
        }));
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsLoading(true);

      // Validation du formulaire
      const newErrors = validateContactForm(formData);

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsLoading(false);
        return;
      }

      // Soumission du formulaire
      const response = await submitContactForm(formData);

      if (response.success) {
        setIsSubmitted(true);
        setFormData(initialFormData);
        setErrors({});
        // Réinitialiser le message de succès après 5 secondes
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        setErrors({
          message: response.errors?.message || response.message,
        });
      }

      setIsLoading(false);
    },
    [formData]
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
  }, []);

  return {
    formData,
    errors,
    isLoading,
    isSubmitted,
    handleChange,
    handleCheckboxChange,
    handleSubmit,
    resetForm,
  };
};
