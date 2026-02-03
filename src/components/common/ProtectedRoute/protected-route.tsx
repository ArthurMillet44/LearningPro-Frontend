/**
 * Composant ProtectedRoute
 * Protège les routes nécessitant une authentification
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/use-auth';




interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  redirectTo = '/login',
}) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Affichage d'un loader pendant la vérification de l'authentification
  if (loading) {
    return (
      <div className="protected-route-loading">
        <div className="spinner"></div>
        <p>Vérification de l'authentification...</p>
      </div>
    );
  }

  // Redirection vers la page de connexion si non authentifié
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Affichage du contenu protégé si authentifié
  return <>{children}</>;
};
