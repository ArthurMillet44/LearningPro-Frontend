import { authenticatedFetch } from "./auth-fetch-api";
import type { CartResponse } from "../types/cart";

const toCartResponse = async (response: Response): Promise<CartResponse> => {
  const data = await response.json();
  if (!response.ok) {
    return {
      success: false,
      message: data.message || `Erreur HTTP: ${response.status}`,
      _status: response.status,
    } as CartResponse & { _status: number };
  }
  return data;
};

export const getCart = async (): Promise<CartResponse> =>
  toCartResponse(await authenticatedFetch("/api/cart"));

export const addCartItem = async (
  moodleCourseId: number,
): Promise<CartResponse> =>
  toCartResponse(
    await authenticatedFetch("/api/cart/items", {
      method: "POST",
      body: JSON.stringify({ moodleCourseId }),
    }),
  );

export const removeCartItem = async (itemId: number): Promise<CartResponse> =>
  toCartResponse(
    await authenticatedFetch(`/api/cart/items/${itemId}`, { method: "DELETE" }),
  );

export const clearCart = async (): Promise<CartResponse> =>
  toCartResponse(await authenticatedFetch("/api/cart/delete", { method: "DELETE" }));
