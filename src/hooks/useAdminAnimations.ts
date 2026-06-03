import { useCallback, useState } from "react";
import { createAnimation, updateAnimation, deleteAnimation } from "../api/admin-animations-api";
import type { Animation } from "../types/animation";

type AnimationPayload = Omit<Animation, "id">;

interface UseAdminAnimationsResult {
  saving: boolean;
  error: string | null;
  create: (data: AnimationPayload) => Promise<Animation | null>;
  update: (id: number, data: AnimationPayload) => Promise<Animation | null>;
  remove: (id: number) => Promise<boolean>;
}

export const useAdminAnimations = (): UseAdminAnimationsResult => {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(async (data: AnimationPayload) => {
    setSaving(true);
    setError(null);
    try {
      return await createAnimation(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la création.");
      return null;
    } finally {
      setSaving(false);
    }
  }, []);

  const update = useCallback(async (id: number, data: AnimationPayload) => {
    setSaving(true);
    setError(null);
    try {
      return await updateAnimation(id, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la modification.");
      return null;
    } finally {
      setSaving(false);
    }
  }, []);

  const remove = useCallback(async (id: number) => {
    setSaving(true);
    setError(null);
    try {
      await deleteAnimation(id);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      return false;
    } finally {
      setSaving(false);
    }
  }, []);

  return { saving, error, create, update, remove };
};
