/**
 * Hook personnalisé useAuth
 * Gère l'état d'authentification de l'application
 */

import { useState, useCallback } from 'react';
import type { AuthState, LoginCredentials } from '../types/auth';
import { loginUser, logoutUser, getCurrentUser, isAuthenticated } from '../services/auth-service';
import { validateLoginForm, hasValidationErrors } from '../utils/validation-utils';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: isAuthenticated(),
    user: getCurrentUser(),
    token: localStorage.getItem('auth_token'),
    loading: false,
    error: null,
  });

  /**
   * Connecte l'utilisateur
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    // Validation des champs
    const validationErrors = validateLoginForm(credentials);
    if (hasValidationErrors(validationErrors)) {
      const errorMessage = Object.values(validationErrors)[0];
      setAuthState(prev => ({
        ...prev,
        error: errorMessage || 'Erreur de validation',
      }));
      return { success: false, errors: validationErrors };
    }

    // Début du chargement
    setAuthState(prev => ({
      ...prev,
      loading: true,
      error: null,
    }));

    try {
      const response = await loginUser(credentials);

      const token = response.accessToken ?? response.token;

      if (response.success && response.user && token) {
        setAuthState({
          isAuthenticated: true,
          user: response.user,
          token,
          loading: false,
          error: null,
        });
        return { success: true };
      } else {
        setAuthState(prev => ({
          ...prev,
          loading: false,
          error: response.message || 'Identifiants incorrects',
        }));
        return { success: false, message: response.message };
      }
    } catch {
      const errorMessage = 'Une erreur est survenue lors de la connexion';
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      return { success: false, message: errorMessage };
    }
  }, []);

  /**
   * Déconnecte l'utilisateur
   */
  const logout = useCallback(async () => {
    setAuthState(prev => ({ ...prev, loading: true }));

    try {
      await logoutUser();
      setAuthState({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,
      });
    } catch {
      console.error('Erreur lors de la déconnexion');
      // Même en cas d'erreur, on déconnecte l'utilisateur côté client
      setAuthState({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,
      });
    }
  }, []);

  /**
   * Efface l'erreur d'authentification
   */
  const clearError = useCallback(() => {
    setAuthState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...authState,
    login,
    logout,
    clearError,
  };
};
