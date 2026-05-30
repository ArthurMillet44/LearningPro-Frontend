import { useState, useEffect } from "react";
import type { Animation } from "../types/animation";
import { getAnimations } from "../api/animations-api";

interface UseAnimationsResult {
  animations: Animation[];
  loading: boolean;
  error: Error | null;
}

export const useAnimations = (): UseAnimationsResult => {
  const [animations, setAnimations] = useState<Animation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchAnimations = async () => {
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
    };

    fetchAnimations();
  }, []);

  return { animations, loading, error };
};
