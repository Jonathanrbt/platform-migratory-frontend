import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Loader2 } from 'lucide-react';

export const GoogleCallbackPage = () => {
  const [searchParams] = useSearchParams();
  const { loginWithToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const profileComplete = searchParams.get('profileComplete');
    
    // Clean URL to not expose the token visually
    if (window.history.replaceState) {
      const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
      window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
    }

    if (!token) {
      navigate('/auth/login', { state: { error: 'No se recibió el token de autenticación' }, replace: true });
      return;
    }

    const authenticate = async () => {
      try {
        const user = await loginWithToken(token);
        
        if (profileComplete === 'false' || !user.documentType || !user.documentNumber) {
          navigate('/auth/complete-profile', { replace: true });
          return;
        }

        const redirectPath = (user.role === 'Abogado' || user.role === 'admin') 
          ? '/abogado/dashboard' 
          : '/cliente/dashboard';
        navigate(redirectPath, { replace: true });
      } catch (err) {
        navigate('/auth/login', { state: { error: 'Error al validar la sesión con Google' + err}, replace: true });
      }
    };

    authenticate();
  }, [searchParams, loginWithToken, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
      <p className="text-gray-600">Completando inicio de sesión...</p>
    </div>
  );
};