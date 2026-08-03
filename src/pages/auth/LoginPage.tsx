import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { LoadingScreen } from '../../components/ui/LoadingScreen';
import { useAuth } from '../../hooks/useAuth';
import type { User } from '../../types/auth';

const loginSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  const [error, setError] = useState<string | null>(
    (location.state as Record<string, string>)?.error || searchParams.get('error') || null
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated && user) {
      setIsTransitioning(true);
      if (!user.documentType || !user.documentNumber) {
        navigate('/auth/complete-profile', { replace: true });
        return;
      }
      const redirectPath = (user.role === 'Abogado' || user.role === 'admin')
        ? '/abogado/dashboard'
        : '/cliente/dashboard';
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      setIsTransitioning(true);
      const loggedUser = await login(data);
      handleRedirect(loggedUser);
    } catch (err: unknown) {
      setIsTransitioning(false);
      const error = err as { response?: { status?: number; data?: { message?: string } } };
      if (error.response?.status === 403) {
        navigate('/verify-email', { state: { email: data.email } });
        return;
      }
      setError(error.response?.data?.message || 'Credenciales incorrectas');
    }
  };

  const handleRedirect = (loggedUser: User) => {
    if (!loggedUser.documentType || !loggedUser.documentNumber) {
      navigate('/auth/complete-profile', { replace: true });
      return;
    }
    const dashboardPath =
      loggedUser.role === 'Abogado' || loggedUser.role === 'admin'
        ? '/abogado/dashboard'
        : '/cliente/dashboard';
    const redirectPath =
      !from || from === '/' || from.startsWith('/auth') ? dashboardPath : from;

    navigate(redirectPath, { replace: true });
  };

  const handleGoogleLogin = () => {
    setIsTransitioning(true);
    const apiUrl = import.meta.env.VITE_API_URL;
    window.location.href = `${apiUrl}/auth/google/url`;
  };

  if (isTransitioning || isSubmitting) {
    return <LoadingScreen message="Iniciando sesión..." />;
  }

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver al inicio
      </Link>

      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">Bienvenido de nuevo</h2>
        <p className="mt-2 text-sm text-muted">
          Ingresa tus credenciales para acceder a tu cuenta
        </p>
      </div>
      
      {error ? (
        <div className="p-3 bg-error/10 border border-error/20 text-error text-sm rounded-md text-center">
          {error}
        </div>
      ) : null}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input 
          label="Correo electrónico" 
          type="email" 
          placeholder="usuario@ejemplo.com"
          {...register('email')}
          error={errors.email?.message}
        />
        <Input 
          label="Contraseña" 
          type="password" 
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
        />
        
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted">
            <input type="checkbox" className="rounded border-border text-primary focus:ring-primary" />
            Recordarme
          </label>
          <Link to="/forgot-password" className="font-medium text-primary hover:text-primary/80">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <Button
          className="w-full"
          size="lg"
          type="submit"
          disabled={isSubmitting}
        >
          Iniciar Sesión
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm uppercase">
          <span className="bg-background px-2 text-muted">O continúa con</span>
        </div>
      </div>

      <div className="flex justify-center w-full">
        <Button 
          type="button" 
          variant="outline" 
          className="w-full flex items-center justify-center gap-2"
          onClick={handleGoogleLogin}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Continuar con Google
        </Button>
      </div>

      <p className="text-center text-sm text-muted">
        ¿No tienes una cuenta?{' '}
        <Link to="/auth/register" className="font-medium text-primary hover:text-primary/80">
          Regístrate
        </Link>
      </p>
    </div>
  );
};