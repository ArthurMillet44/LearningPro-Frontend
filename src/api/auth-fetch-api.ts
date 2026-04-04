import { refreshTokens } from "../services/auth-service";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const redirectToLogin = () => {
  window.location.href = "/login";
};

// Fonction centrale pour tous les appels API authentifiés.
// Le cookie d'access token est envoyé automatiquement par le navigateur via credentials: 'include'.
export const authenticatedFetch = async (
  path: string,
  options: RequestInit = {},
): Promise<Response> => {
  const headers = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) ?? {}),
  };

  // Le cookie est transmis automatiquement par le navigateur
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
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

  // Le renouvellement a réussi → on refait la requête avec le nouveau cookie
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });
};
