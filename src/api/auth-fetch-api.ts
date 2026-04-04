import { getAuthToken, refreshTokens } from "../services/auth-service";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const redirectToLogin = () => {
  window.location.href = "/login";
};

// Fonction centrale pour tous les appels API authentifiés qui ajoute automatiquement le token de l'utilisateur à chaque requête
export const authenticatedFetch = async (
  path: string,
  options: RequestInit = {},
): Promise<Response> => {
  // Construit les headers avec le token JWT actuel de l'utilisateur
  const buildHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getAuthToken()}`,
    ...((options.headers as Record<string, string>) ?? {}),
  });

  // Envoi de la requête au serveur
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(),
  });

  // Si le serveur ne répond pas "accès refusé", on retourne la réponse telle quelle
  if (response.status !== 401 && response.status !== 403) return response;

  // Le serveur a répondu "accès refusé" → on tente de renouveler la session silencieusement
  const refreshed = await refreshTokens();

  if (!refreshed) {
    // Le renouvellement a échoué → on redirige l'utilisateur vers le login
    redirectToLogin();
    return response;
  }

  // Le renouvellement a réussi → on refait la requête originale avec le nouveau token
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(),
  });
};
