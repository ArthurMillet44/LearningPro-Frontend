/**
 * Composant ProtectedRoute
 * Protège les routes nécessitant une authentification
 */

import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/use-auth';
import { getRefreshToken, refreshTokens } from '../../../services/auth-service';
import LoadingScreen from '../LoadingScreen/LoadingScreen';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  redirectTo = '/login',
}) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [checking, setChecking] = useState(!isAuthenticated);
  const [allowed, setAllowed] = useState(isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      setAllowed(true);
      setChecking(false);
      return;
    }

    // Pas de token du tout — inutile de tenter un refresh
    if (!getRefreshToken()) {
      setAllowed(false);
      setChecking(false);
      return;
    }

    // Token absent ou expiré mais refresh token présent → tente un refresh silencieux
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

  if (!allowed) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
