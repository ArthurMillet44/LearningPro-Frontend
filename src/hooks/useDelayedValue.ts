/**
 * Hook: useDelayedValue
 * Retourne une valeur "retardée" pour réduire la fréquence d'appels lorsque la valeur change rapidement.
 */
import { useEffect, useState } from "react";

export function useDelayedValue<T>(value: T, delay = 300): T {
  const [delayed, setDelayed] = useState<T>(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDelayed(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  return delayed;
}

export default useDelayedValue;
