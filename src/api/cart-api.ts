import { getAuthToken } from "../services/auth-service";
import type { CartResponse } from "../types/cart";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getAuthToken()}`,
});

export const getCart = async (): Promise<CartResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/cart`, {
    method: "GET",
    headers: authHeaders(),
  });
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

export const addCartItem = async (
  moodleCourseId: number,
): Promise<CartResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/cart/items`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ moodleCourseId }),
  });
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

export const removeCartItem = async (itemId: number): Promise<CartResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/cart/items/${itemId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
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

export const clearCart = async (): Promise<CartResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/cart`, {
    method: "DELETE",
    headers: authHeaders(),
  });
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
