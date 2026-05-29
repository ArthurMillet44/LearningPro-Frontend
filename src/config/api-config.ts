/**
 * Configuration centralisée de l'URL de base de l'API
 * Priorité a VITE_API_BASE_URL (standard Vite), sinon API_BASE_URL.
 * Supprime le slash final pour eviter les URLs en //api/...
 */

const rawApiBaseUrl =
	import.meta.env.VITE_API_BASE_URL ??
	import.meta.env.API_BASE_URL ??
	'http://localhost:3000';

export const API_BASE_URL = rawApiBaseUrl.replace(/\/+$/, '');



