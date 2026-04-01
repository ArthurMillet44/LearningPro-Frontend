import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAuthToken,
  getRefreshToken,
  getTokenExpiry,
  refreshTokens,
  removeAuthToken,
  removeRefreshToken,
  removeUserData,
} from "../services/auth-service";

const REFRESH_BEFORE_EXPIRY_MS = 60 * 1000; // Refresh 1 min avant expiry
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // Déconnexion après 30 min d'inactivité
const ACTIVITY_EVENTS = [
  "mousedown",
  "keydown",
  "scroll",
  "touchstart",
] as const;

export const useTokenRefresh = () => {
  const navigate = useNavigate();

  const logout = useCallback(() => {
    removeAuthToken();
    removeRefreshToken();
    removeUserData();
    navigate("/login");
  }, [navigate]);

  // Refresh proactif : planifie un refresh 1 min avant l'expiry de l'access token
  useEffect(() => {
    if (!getAuthToken() || !getRefreshToken()) return;

    let timerId: ReturnType<typeof setTimeout>;

    const scheduleNextRefresh = () => {
      const token = getAuthToken();
      if (!token) return;

      const exp = getTokenExpiry(token);
      if (!exp) return;

      const msUntilExpiry = exp * 1000 - Date.now();
      const refreshIn = Math.max(msUntilExpiry - REFRESH_BEFORE_EXPIRY_MS, 0);

      timerId = setTimeout(async () => {
        const success = await refreshTokens();
        if (!success) {
          logout();
          return;
        }
        scheduleNextRefresh();
      }, refreshIn);
    };

    scheduleNextRefresh();

    return () => clearTimeout(timerId);
  }, [logout]);

  // Déconnexion après 2h d'inactivité
  useEffect(() => {
    if (!getAuthToken()) return;

    let inactivityTimer: ReturnType<typeof setTimeout>;

    const resetInactivityTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(logout, INACTIVITY_TIMEOUT_MS);
    };

    ACTIVITY_EVENTS.forEach((e) =>
      window.addEventListener(e, resetInactivityTimer, { passive: true }),
    );
    resetInactivityTimer();

    return () => {
      clearTimeout(inactivityTimer);
      ACTIVITY_EVENTS.forEach((e) =>
        window.removeEventListener(e, resetInactivityTimer),
      );
    };
  }, [logout]);
};
