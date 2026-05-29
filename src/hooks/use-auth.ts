import { createContext, useContext, useState, useCallback } from "react";
import type { AuthState, LoginCredentials, User } from "../types/auth";
import {
  loginUser,
  logoutUser,
  getCurrentUser,
  isAuthenticated,
  storeUserData,
  removeUserData,
} from "../services/auth-service";
import {
  validateLoginForm,
  hasValidationErrors,
} from "../utils/validation-utils";

// ── Types ──────────────────────────────────────────────────────────────────

export interface AuthContextValue extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; errors?: Record<string, string | undefined>; message?: string }>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearError: () => void;
}

// ── Context ────────────────────────────────────────────────────────────────

export const AuthContext = createContext<AuthContextValue | null>(null);

// ── Hook interne — logique partagée ───────────────────────────────────────

export const useAuthState = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: isAuthenticated(),
    user: getCurrentUser(),
    token: null,
    loading: false,
    error: null,
  });

  const login = useCallback(async (credentials: LoginCredentials) => {
    const validationErrors = validateLoginForm(credentials);
    if (hasValidationErrors(validationErrors)) {
      const errorMessage = Object.values(validationErrors)[0];
      setAuthState((prev) => ({ ...prev, error: errorMessage || "Erreur de validation" }));
      return { success: false, errors: validationErrors };
    }

    setAuthState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const response = await loginUser(credentials);
      if (response.success && response.user) {
        setAuthState({ isAuthenticated: true, user: response.user, token: null, loading: false, error: null });
        return { success: true };
      } else {
        setAuthState((prev) => ({ ...prev, loading: false, error: response.message || "Identifiants incorrects" }));
        return { success: false, message: response.message };
      }
    } catch {
      const errorMessage = "Une erreur est survenue lors de la connexion";
      setAuthState((prev) => ({ ...prev, loading: false, error: errorMessage }));
      return { success: false, message: errorMessage };
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthState((prev) => ({ ...prev, loading: true }));
    try {
      await logoutUser();
    } catch {
      console.error("Erreur lors de la déconnexion");
    } finally {
      setAuthState({ isAuthenticated: false, user: null, token: null, loading: false, error: null });
    }
  }, []);

  const clearError = useCallback(() => {
    setAuthState((prev) => ({ ...prev, error: null }));
  }, []);

  const setUser = useCallback((user: User | null) => {
    if (user) {
      storeUserData(user);
      setAuthState((prev) => ({ ...prev, isAuthenticated: true, user }));
      return;
    }

    removeUserData();
    setAuthState((prev) => ({ ...prev, isAuthenticated: false, user: null }));
  }, []);

  return { ...authState, login, logout, setUser, clearError };
};

// ── Hook public ────────────────────────────────────────────────────────────

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
};
