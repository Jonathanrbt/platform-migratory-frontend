import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../hooks/useAuth';
import type { User } from '../../types/auth';

const loginSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const { login, loginWithGoogle, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated && user) {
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
      const loggedUser = await login(data);
      handleRedirect(loggedUser);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Credenciales incorrectas');
    }
  };

  const handleRedirect = (loggedUser: User) => {
    const redirectPath = from === '/' 
      ? (loggedUser.role === 'Abogado' || loggedUser.role === 'admin' ? '/abogado/dashboard' : '/cliente/dashboard')
      : from;
      
    navigate(redirectPath, { replace: true });
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    try {
      setError(null);
      if (credentialResponse.credential) {
        const loggedUser = await loginWithGoogle(credentialResponse.credential);
        handleRedirect(loggedUser);
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Error al iniciar sesión con Google');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Bienvenido de nuevo</h2>
        <p className="mt-2 text-sm text-gray-600">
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
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
            Recordarme
          </label>
          <a href="#" className="font-medium text-primary hover:text-primary/80">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <Button 
          className="w-full" 
          size="lg" 
          type="submit" 
          isLoading={isSubmitting}
        >
          Iniciar Sesión
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm uppercase">
          <span className="bg-background px-2 text-gray-500">O continúa con</span>
        </div>
      </div>

      <div className="flex justify-center w-full">
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => setError('Error al iniciar sesión con Google')}
          theme="outline"
          width="320"
          text="signin_with"
          shape="rectangular"
        />
      </div>

      <p className="text-center text-sm text-gray-600">
        ¿No tienes una cuenta?{' '}
        <Link to="/auth/register" className="font-medium text-primary hover:text-primary/80">
          Regístrate
        </Link>
      </p>
    </div>
  );
};
