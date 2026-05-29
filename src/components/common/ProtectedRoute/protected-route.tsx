/**
 * Composant ProtectedRoute
 * Protège les routes nécessitant une authentification
 */

import React, { useState, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/use-auth";
import { refreshTokens } from "../../../services/auth-service";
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
  const [refreshAllowed, setRefreshAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      return;
    }

    // L'utilisateur n'est pas connecté → on tente un refresh silencieux
    // Le cookie de refresh token est envoyé automatiquement par le navigateur
    // si  pas de cookie valide ->  échec
    let cancelled = false;

    const tryRefresh = async () => {
      const success = await refreshTokens();
      if (!cancelled) {
        setRefreshAllowed(success);
      }
    };

    void tryRefresh();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const checking = !isAuthenticated && refreshAllowed === null;
  const allowed = isAuthenticated || refreshAllowed === true;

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
