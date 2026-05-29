import { useCallback, useState } from "react";
import { getMyProfile, updateMyProfile } from "../api/profile-api";
import { hasValidationErrors, validateProfileUpdateForm } from "../utils/validation-utils";
import type { User } from "../types/auth";
import type { ProfileUpdateErrors, ProfileUpdateInput } from "../types/profile";

interface UseProfileResult {
  profile: User | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  successMessage: string | null;
  fieldErrors: ProfileUpdateErrors;
  loadProfile: () => Promise<boolean>;
  saveProfile: (input: ProfileUpdateInput) => Promise<{ success: boolean; user?: User }>;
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

export const useProfile = (): UseProfileResult => {
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ProfileUpdateErrors>({});

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getMyProfile();
      if (!response.success || !response.data) {
        setError(response.message ?? "Impossible de charger le profil.");
        return false;
      }

      setProfile(response.data);
      return true;
    } catch (error) {
      setError(resolveActionErrorMessage(error, "Impossible de charger le profil."));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveProfile = useCallback(async (input: ProfileUpdateInput) => {
    setSaving(true);
    setError(null);
    setSuccessMessage(null);

    const validationErrors = validateProfileUpdateForm(input);
    setFieldErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setSaving(false);
      return { success: false };
    }

    try {
      const response = await updateMyProfile(input);
      if (!response.success || !response.data) {
        setError(response.message ?? "La mise a jour du profil a echoue.");
        return { success: false };
      }

      setProfile(response.data);
      setSuccessMessage(response.message ?? "Profil mis a jour avec succes.");
      return { success: true, user: response.data };
    } catch (error) {
      setError(resolveActionErrorMessage(error, "La mise a jour du profil a echoue."));
      return { success: false };
    } finally {
      setSaving(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccessMessage(null);
  }, []);

  return {
    profile,
    loading,
    saving,
    error,
    successMessage,
    fieldErrors,
    loadProfile,
    saveProfile,
    clearMessages,
  };
};
