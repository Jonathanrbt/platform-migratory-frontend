import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LoadingScreen } from '../../components/ui/LoadingScreen';
import { LandingPage } from './LandingPage';

export const LandingGate = () => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <LoadingScreen message="Cargando..." />;
  }

  if (isAuthenticated && user) {
    if (!user.documentType || !user.documentNumber) {
      return <Navigate to="/auth/complete-profile" replace />;
    }
    const redirectPath =
      user.role === 'Abogado' || user.role === 'admin'
        ? '/abogado/dashboard'
        : '/cliente/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return <LandingPage />;
};
