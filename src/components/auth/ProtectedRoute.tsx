import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { UserRole } from '../../types/auth';
import { LoadingScreen } from '../ui/LoadingScreen';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles
}) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen message="Preparando tu sesión..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  const isProfileIncomplete = !user?.documentType || !user?.documentNumber;
  const isAtCompleteProfilePage = location.pathname === '/auth/complete-profile';

  if (isProfileIncomplete && !isAtCompleteProfilePage) {
    return <Navigate to="/auth/complete-profile" replace />;
  }

  if (!isProfileIncomplete && isAtCompleteProfilePage) {
    const redirectPath = (user?.role === 'Abogado' || user?.role === 'admin') ? '/abogado/dashboard' : '/cliente/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    const redirectPath = (user.role === 'Abogado' || user.role === 'admin') ? '/abogado/dashboard' : '/cliente/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};
