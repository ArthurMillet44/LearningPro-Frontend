import { getAuthToken, refreshTokens } from "../services/auth-service";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const redirectToLogin = () => {
  window.location.href = "/login";
};

/**
 * Wrapper fetch authentifié.
 * Sur 401 : tente un refresh silencieux et rejoue la requête une fois.
 * Si le refresh échoue : redirige vers /login.
 */
export const apiFetch = async (
  path: string,
  options: RequestInit = {}
): Promise<Response> => {
  const buildHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getAuthToken()}`,
    ...((options.headers as Record<string, string>) ?? {}),
  });

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(),
  });

  if (response.status !== 401 && response.status !== 403) return response;

  // Tentative de refresh silencieux
  const refreshed = await refreshTokens();

  if (!refreshed) {
    redirectToLogin();
    // Retourne la réponse 401 originale pour ne pas bloquer l'appelant
    return response;
  }

  // Rejouer la requête avec le nouveau token
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(),
  });
};
