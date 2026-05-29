import { useCallback, useState } from "react";
import { deleteMyAccount } from "../api/profile-api";
import { hasValidationErrors, validateDeleteAccountForm } from "../utils/validation-utils";
import type { DeleteAccountErrors, DeleteAccountFormData } from "../types/profile";

interface UseDeleteAccountResult {
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  fieldErrors: DeleteAccountErrors;
  submitDeleteAccount: (input: DeleteAccountFormData) => Promise<boolean>;
  clearMessages: () => void;
}

export const useDeleteAccount = (): UseDeleteAccountResult => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<DeleteAccountErrors>({});

  const submitDeleteAccount = useCallback(async (input: DeleteAccountFormData) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const validationErrors = validateDeleteAccountForm(input);
    setFieldErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setLoading(false);
      return false;
    }

    try {
      const response = await deleteMyAccount({ password: input.password });
      if (!response.success) {
        setError(response.message ?? "La suppression du compte a echoue.");
        return false;
      }

      setSuccessMessage(response.message ?? "Compte supprime.");
      return true;
    } catch {
      setError("La suppression du compte a echoue.");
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
    submitDeleteAccount,
    clearMessages,
  };
};
