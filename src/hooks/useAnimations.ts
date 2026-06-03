import { useState, useEffect, useCallback } from "react";
import type { Animation } from "../types/animation";
import { getAnimations } from "../api/animations-api";

interface UseAnimationsResult {
  animations: Animation[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const useAnimations = (): UseAnimationsResult => {
  const [animations, setAnimations] = useState<Animation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchAnimations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAnimations();
      setAnimations(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnimations();
  }, [fetchAnimations]);

  return { animations, loading, error, refetch: fetchAnimations };
};
