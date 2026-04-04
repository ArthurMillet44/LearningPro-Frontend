/**
 * Composant ProtectedRoute
 * Protège les routes nécessitant une authentification
 */

import React, { useState, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/use-auth";
import { getRefreshToken, refreshTokens } from "../../../services/auth-service";
import LoadingScreen from "../LoadingScreen/LoadingScreen";

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  redirectTo = "/login",
}) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // On vérifie si l'utilisateur peut accéder à la page
  // Si l'utilisateur est déjà connecté on n'a pas besoin de vérifier
  const [checking, setChecking] = useState(!isAuthenticated);

  // On vérifie si l'utilisateur a le droit d'accéder à la page
  // Si l'utilisateur est déjà connecté il a le droit
  const [allowed, setAllowed] = useState(isAuthenticated);

  useEffect(() => {
    // L'utilisateur est déjà connecté -> pas besoin de vérifier
    if (isAuthenticated) {
      setAllowed(true);
      setChecking(false);
      return;
    }

    // L'utilisateur n'est pas connecté et n'a pas de refresh token
    // → impossible de renouveler la session, on le redirige vers le login
    if (!getRefreshToken()) {
      setAllowed(false);
      setChecking(false);
      return;
    }

    // L'utilisateur n'est pas connecté mais il a un refresh token
    // → on essaie de renouveler sa session avant de décider
    const tryRefresh = async () => {
      const success = await refreshTokens();
      setAllowed(success);
      setChecking(false);
    };

    tryRefresh();
  }, [isAuthenticated]);

  if (checking) {
    return <LoadingScreen text="Vérification de la session..." />;
  }

  // Accès refusé → on redirige vers le login en mémorisant la page demandée
  if (!allowed) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Accès autorisé → on affiche la page demandée
  return <>{children}</>;
};
