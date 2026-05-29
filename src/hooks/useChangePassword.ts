import { useCallback, useState } from "react";
import { changeMyPassword } from "../api/profile-api";
import { hasValidationErrors, validateChangePasswordForm } from "../utils/validation-utils";
import type { ChangePasswordErrors, ChangePasswordFormData } from "../types/profile";

interface UseChangePasswordResult {
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  fieldErrors: ChangePasswordErrors;
  submitChangePassword: (input: ChangePasswordFormData) => Promise<boolean>;
  clearMessages: () => void;
}

const resolveActionErrorMessage = (error: unknown, fallbackMessage: string): string => {
  if (error instanceof TypeError && /fetch/i.test(error.message)) {
    return "Requete bloquee (reseau/CORS). Verifiez le backend: CORS doit autoriser PATCH et les cookies auth.";
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallbackMessage;
};

export const useChangePassword = (): UseChangePasswordResult => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ChangePasswordErrors>({});

  const submitChangePassword = useCallback(async (input: ChangePasswordFormData) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const validationErrors = validateChangePasswordForm(input);
    setFieldErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setLoading(false);
      return false;
    }

    try {
      const response = await changeMyPassword({
        currentPassword: input.currentPassword,
        newPassword: input.newPassword,
      });

      if (!response.success) {
        setError(response.message ?? "Le changement de mot de passe a echoue.");
        return false;
      }

      setSuccessMessage(response.message ?? "Mot de passe mis a jour.");
      return true;
    } catch (error) {
      setError(resolveActionErrorMessage(error, "Le changement de mot de passe a echoue."));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccessMessage(null);
  }, []);

  return {
    loading,
    error,
    successMessage,
    fieldErrors,
    submitChangePassword,
    clearMessages,
  };
};
