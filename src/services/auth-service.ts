/**
 * Service d'authentification
 * Gère les appels API pour l'authentification
 */

import type {
  LoginCredentials,
  LoginResponse,
  SignupData,
  SignupResponse,
  User,
} from '../types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Stocke le token JWT dans le localStorage
 */
const AUTH_TOKEN_KEY = 'auth_token';
const AUTH_REFRESH_TOKEN_KEY = 'refresh_token';

export const storeAuthToken = (token: string): void => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const storeRefreshToken = (token: string): void => {
  localStorage.setItem(AUTH_REFRESH_TOKEN_KEY, token);
};

/**
 * Récupère le token JWT depuis le localStorage
 */
export const getAuthToken = (): string | null => {
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(AUTH_REFRESH_TOKEN_KEY);
};

/**
 * Supprime le token JWT du localStorage
 */
export const removeAuthToken = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const removeRefreshToken = (): void => {
  localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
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
type RawUser = {
  userId?: string;
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  phone?: string;
  address?: string;
  avatar?: string;
  createdAt?: string;
};

const normalizeUser = (rawUser: RawUser): User => ({
  id: rawUser.userId ?? rawUser.id ?? '',
  email: rawUser.email ?? '',
  firstName: rawUser.firstName ?? '',
  lastName: rawUser.lastName ?? '',
  role: rawUser.role ?? '',
  phone: rawUser.phone,
  address: rawUser.address,
  avatar: rawUser.avatar,
  createdAt: rawUser.createdAt,
});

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
    const accessToken = data.accessToken ?? data.token;
    const refreshToken = data.refreshToken;

    if (accessToken) {
      storeAuthToken(accessToken);
    }
    const normalizedUser = data.user ? normalizeUser(data.user) : undefined;
    if (normalizedUser) {
      storeUserData(normalizedUser);
    }

    if (refreshToken) {
      storeRefreshToken(refreshToken);
    }

    return {
      success: true,
      message: data.message,
      token: accessToken,
      accessToken,
      refreshToken,
      user: normalizedUser,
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
 * Inscrit un utilisateur
 * @param data - Données d'inscription
 * @returns Réponse du serveur
 */
export const registerUser = async (data: SignupData): Promise<SignupResponse> => {
  try {
    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      phone: null as string | null,
      address: null as string | null,
    };

    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const responseBody = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: responseBody.message || `Erreur HTTP: ${response.status}`,
      };
    }

    return {
      success: Boolean(responseBody.success),
      message: responseBody.message,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de l'inscription";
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
    removeRefreshToken();
    removeUserData();
  }
};

/**
 * Renouvelle l'access token via le refresh token
 * Retourne true si le refresh a réussi, false sinon
 */
let _refreshPromise: Promise<boolean> | null = null;

export const refreshTokens = async (): Promise<boolean> => {
  // Si un refresh est déjà en cours, on attend son résultat
  if (_refreshPromise) return _refreshPromise;

  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  _refreshPromise = (async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        removeAuthToken();
        removeRefreshToken();
        removeUserData();
        return false;
      }

      const data = await response.json();
      if (data.accessToken) storeAuthToken(data.accessToken);
      if (data.refreshToken) storeRefreshToken(data.refreshToken);
      return true;
    } catch {
      return false;
    }
  })().finally(() => {
    _refreshPromise = null;
  });

  return _refreshPromise;
};

/**
 * Décode le timestamp d'expiration d'un JWT (sans vérifier la signature)
 */
export const getTokenExpiry = (token: string): number | null => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return typeof payload.exp === 'number' ? payload.exp : null;
  } catch {
    return null;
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
