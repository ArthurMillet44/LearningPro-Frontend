import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAuthToken,
  removeAuthToken,
  removeRefreshToken,
  removeUserData,
} from "../services/auth-service";

// Déconnexion après 30 min d'inactivité
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const ACTIVITY_EVENTS = [
  "mousedown",
  "keydown",
  "scroll",
  "touchstart",
] as const;

export const useTokenRefresh = () => {
  const navigate = useNavigate();

  // Déconnecte l'utilisateur et supprime ses données du navigateur
  // puis le redirige vers la page de connexion
  const logout = useCallback(() => {
    removeAuthToken();
    removeRefreshToken();
    removeUserData();
    navigate("/login");
  }, [navigate]);

  useEffect(() => {
    // Si l'utilisateur n'est pas connecté alors rien à surveiller
    if (!getAuthToken()) return;

    let inactivityTimer: ReturnType<typeof setTimeout>;

    // Remet le compteur d'inactivité à zéro à chaque interaction de l'utilisateur
    const resetInactivityTimer = () => {
      clearTimeout(inactivityTimer);
      // Si l'utilisateur ne fait rien pendant 30 min, on le déconnecte
      inactivityTimer = setTimeout(logout, INACTIVITY_TIMEOUT_MS);
    };

    // On écoute ces événements pour détecter que l'utilisateur est actif
    ACTIVITY_EVENTS.forEach((e) =>
      window.addEventListener(e, resetInactivityTimer, { passive: true }),
    );

    // Démarre le compteur dès le montage du composant
    resetInactivityTimer();

    // Nettoyage quand l'utilisateur quitte la page ou que le composant est démonté
    return () => {
      clearTimeout(inactivityTimer);
      ACTIVITY_EVENTS.forEach((e) =>
        window.removeEventListener(e, resetInactivityTimer),
      );
    };
  }, [logout]);
};
