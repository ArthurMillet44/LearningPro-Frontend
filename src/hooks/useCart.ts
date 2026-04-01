import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, removeCartItem, clearCart } from "../api/cart-api";
import type { CartItemWithCourse } from "../types/cart";

const AUTH_ERROR_CODES = [401, 403];

interface UseCartReturn {
  items: CartItemWithCourse[];
  loading: boolean;
  error: string | null;
  total: number;
  removeItem: (itemId: number) => Promise<void>;
  emptyCart: () => Promise<void>;
}

export const useCart = (): UseCartReturn => {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItemWithCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleAuthError = useCallback(
    (status?: number) => {
      if (status && AUTH_ERROR_CODES.includes(status)) {
        navigate("/login");
        return true;
      }
      return false;
    },
    [navigate]
  );

  useEffect(() => {
    const fetchCart = async () => {
      setLoading(true);
      setError(null);
      const response = await getCart();
      const withStatus = response as typeof response & { _status?: number };
      if (!response.success) {
        if (handleAuthError(withStatus._status)) return;
        setError(response.message);
      } else {
        setItems(response.items ?? []);
      }
      setLoading(false);
    };

    fetchCart();
  }, [handleAuthError]);

  const removeItem = useCallback(
    async (itemId: number) => {
      const response = await removeCartItem(itemId);
      const withStatus = response as typeof response & { _status?: number };
      if (!response.success) {
        if (handleAuthError(withStatus._status)) return;
        setError(response.message);
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== itemId));
    },
    [handleAuthError]
  );

  const emptyCart = useCallback(async () => {
    const response = await clearCart();
    const withStatus = response as typeof response & { _status?: number };
    if (!response.success) {
      if (handleAuthError(withStatus._status)) return;
      setError(response.message);
      return;
    }
    setItems([]);
  }, [handleAuthError]);

  const total = items.reduce((sum, item) => sum + Number(item.price), 0);

  return { items, loading, error, total, removeItem, emptyCart };
};
