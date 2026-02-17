import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import type { UserRole } from '../../types/auth';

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
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // Verificar si el perfil está incompleto
  const isProfileIncomplete = !user?.documentType || !user?.documentNumber;
  const isAtCompleteProfilePage = location.pathname === '/auth/complete-profile';

  if (isProfileIncomplete && !isAtCompleteProfilePage) {
    // Si el perfil está incompleto y no está en la página de completar, redirigir allí
    return <Navigate to="/auth/complete-profile" replace />;
  }

  if (!isProfileIncomplete && isAtCompleteProfilePage) {
    // Si el perfil ya está completo y está intentando ir a la página de completar, redirigir al dashboard
    const redirectPath = (user?.role === 'Abogado' || user?.role === 'admin') ? '/abogado/dashboard' : '/cliente/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirect to their respective dashboard if they don't have access
    const redirectPath = (user.role === 'Abogado' || user.role === 'admin') ? '/abogado/dashboard' : '/cliente/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};
