/**
 * Service d'authentification
 * Gère les appels API pour l'authentification
 */

import type { LoginCredentials, LoginResponse, User } from '../types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Stocke le token JWT dans le localStorage
 */
export const storeAuthToken = (token: string): void => {
  localStorage.setItem('auth_token', token);
};

/**
 * Récupère le token JWT depuis le localStorage
 */
export const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

/**
 * Supprime le token JWT du localStorage
 */
export const removeAuthToken = (): void => {
  localStorage.removeItem('auth_token');
};

/**
 * Stocke les données utilisateur dans le localStorage
 */
export const storeUserData = (user: User): void => {
  localStorage.setItem('user_data', JSON.stringify(user));
};

/**
 * Récupère les données utilisateur depuis le localStorage
 */
export const getUserData = (): User | null => {
  const userData = localStorage.getItem('user_data');
  return userData ? JSON.parse(userData) : null;
};

/**
 * Supprime les données utilisateur du localStorage
 */
export const removeUserData = (): void => {
  localStorage.removeItem('user_data');
};

/**
 * Authentifie un utilisateur
 * @param credentials - Identifiants de connexion
 * @returns Réponse du serveur
 */
export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur HTTP: ${response.status}`,
      };
    }

    const data = await response.json();

    // Stocke le token et les données utilisateur
    if (data.token) {
      storeAuthToken(data.token);
    }
    if (data.user) {
      storeUserData(data.user);
    }

    return {
      success: true,
      token: data.token,
      user: data.user,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur lors de la connexion';
    return {
      success: false,
      message,
    };
  }
};

/**
 * Déconnecte un utilisateur
 */
export const logoutUser = async (): Promise<void> => {
  try {
    const token = getAuthToken();
    
    if (token) {
      await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
  } finally {
    // Nettoie toujours le localStorage
    removeAuthToken();
    removeUserData();
  }
};

/**
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = (): boolean => {
  const token = getAuthToken();
  return token !== null;
};

/**
 * Récupère les informations de l'utilisateur connecté
 */
export const getCurrentUser = (): User | null => {
  if (!isAuthenticated()) {
    return null;
  }
  return getUserData();
};