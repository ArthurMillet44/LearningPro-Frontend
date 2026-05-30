import { authenticatedFetch } from "./auth-fetch-api";
import type { Transaction } from "../types/profile";

interface ApiResult<T> {
  success: boolean;
  message?: string;
  data?: T;
}

export const getUserTransactions = async (userId: string): Promise<ApiResult<Transaction[]>> => {
  const response = await authenticatedFetch(`/api/transactions/user/${userId}`, { method: "GET" });

  if (!response.ok) {
    const body = await response.json().catch(() => ({} as { message?: string }));
    return {
      success: false,
      message: body.message ?? "Impossible de charger l'historique d'achat.",
    };
  }

  const body = await response.json().catch(() => ({ transactions: [] as Transaction[] }));
  return {
    success: true,
    data: body.transactions ?? [],
  };
};
