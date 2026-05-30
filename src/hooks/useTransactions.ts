import { useCallback, useRef, useState } from "react";
import { getUserTransactions } from "../api/transactions-api";
import type { Transaction } from "../types/profile";

interface UseTransactionsResult {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  loadTransactions: (userId: string) => Promise<void>;
}

export const useTransactions = (): UseTransactionsResult => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadedRef = useRef(false);

  const loadTransactions = useCallback(async (userId: string) => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const result = await getUserTransactions(userId);
      if (!result.success) {
        setError(result.message ?? "Impossible de charger l'historique d'achat.");
        return;
      }
      setTransactions(result.data ?? []);
    } catch {
      setError("Impossible de charger l'historique d'achat.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { transactions, loading, error, loadTransactions };
};
