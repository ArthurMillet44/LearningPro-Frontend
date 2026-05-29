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
} from "../types/auth";
import { API_BASE_URL } from '../config/api-config';

// Les tokens (access et refresh) sont désormais stockés dans des cookies HttpOnly
// gérés automatiquement par le navigateur — le frontend ne les voit jamais.

/**
 * Stocke les données utilisateur dans le localStorage
 */
export const storeUserData = (user: User): void => {
  localStorage.setItem("user_data", JSON.stringify(user));
};

/**
 * Récupère les données utilisateur depuis le localStorage
 */
export const getUserData = (): User | null => {
  const userData = localStorage.getItem("user_data");
  return userData ? JSON.parse(userData) : null;
};

/**
 * Supprime les données utilisateur du localStorage
 */
export const removeUserData = (): void => {
  localStorage.removeItem("user_data");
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
  id: rawUser.userId ?? rawUser.id ?? "",
  email: rawUser.email ?? "",
  firstName: rawUser.firstName ?? "",
  lastName: rawUser.lastName ?? "",
  role: rawUser.role ?? "",
  phone: rawUser.phone,
  address: rawUser.address,
  avatar: rawUser.avatar,
  createdAt: rawUser.createdAt,
});

const postJsonWithFallback = async (
  primaryPath: string,
  fallbackPath: string,
  body: unknown,
  includeCredentials = false,
): Promise<Response> => {
  const requestInit: RequestInit = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    ...(includeCredentials ? { credentials: "include" as const } : {}),
  };

  const primaryResponse = await fetch(`${API_BASE_URL}${primaryPath}`, requestInit);
  if (primaryResponse.status !== 404) {
    return primaryResponse;
  }

  return fetch(`${API_BASE_URL}${fallbackPath}`, requestInit);
};

export const loginUser = async (
  credentials: LoginCredentials,
): Promise<LoginResponse> => {
  try {
    // credentials: 'include' est indispensable pour que le navigateur
    // sauvegarde les cookies HttpOnly retournés par le serveur
    const response = await postJsonWithFallback(
      "/api/auth/login",
      "/api/auth/signin",
      credentials,
      true,
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `Erreur HTTP: ${response.status}`,
      };
    }

    const data = await response.json();

    // Les tokens sont dans les cookies HttpOnly
    const normalizedUser = data.user ? normalizeUser(data.user) : undefined;
    if (normalizedUser) {
      storeUserData(normalizedUser);
    }

    return {
      success: true,
      message: data.message,
      user: normalizedUser,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur lors de la connexion";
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
export const registerUser = async (
  data: SignupData,
): Promise<SignupResponse> => {
  try {
    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      phone: null as string | null,
      address: null as string | null,
    };

    const response = await postJsonWithFallback(
      "/api/auth/register",
      "/api/auth/signup",
      payload,
    );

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
    // credentials: 'include' envoie automatiquement le cookie de refresh token au backend
    // qui se charge de le révoquer en base de données
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
  } catch (error) {
    console.error("Erreur lors de la déconnexion:", error);
  } finally {
    // On supprime uniquement les données utilisateur du localStorage
    // Les cookies sont effacés par le backend
    removeUserData();
  }
};

/**
 * Renouvelle l'access token via le refresh token
 * Retourne true si le refresh a réussi, false sinon
 */
let _refreshPromise: Promise<boolean> | null = null;

export const refreshTokens = async (): Promise<boolean> => {
  // Si un refresh est déjà en cours, on attend son résultat plutôt que d'en lancer un deuxième
  if (_refreshPromise) return _refreshPromise;

  _refreshPromise = (async () => {
    try {
      // Le cookie de refresh token est envoyé automatiquement par le navigateur
      // Le backend retourne un nouveau cookie d'access token et un nouveau cookie de refresh token
      const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (!response.ok) {
        // Le refresh token est expiré ou invalide → on efface les données utilisateur
        removeUserData();
        return false;
      }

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
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = (): boolean => {
  return getUserData() !== null;
};

/**
 * Récupère les informations de l'utilisateur connecté
 */
export const getCurrentUser = (): User | null => {
  return getUserData();
};
