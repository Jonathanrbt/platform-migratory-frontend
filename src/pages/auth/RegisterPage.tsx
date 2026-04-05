import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../hooks/useAuth';

const registerSchema = z.object({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  confirmPassword: z.string(),
  consent: z.boolean().refine(val => val === true, {
    message: "Debes aceptar los términos y condiciones"
  })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  const { registerUser, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && user) {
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
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      consent: false
    }
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setError(null);
      // Remove sensitive or unnecessary fields before sending to API
      const { password, email, firstName, lastName } = data;
      await registerUser({ 
        email, 
        password, 
        firstName, 
        lastName, 
        role: 'Cliente' 
      });
      // Redirect to verification page
      navigate('/verify-email', { state: { email } });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Error al crear la cuenta');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Crea tu cuenta</h2>
        <p className="mt-2 text-sm text-gray-600">
          Empieza tu proceso de regularización hoy mismo
        </p>
      </div>

      {error ? (
        <div className="p-3 bg-error/10 border border-error/20 text-error text-sm rounded-md text-center">
          {error}
        </div>
      ) : null}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Nombre" 
            placeholder="Juan" 
            {...register('firstName')}
            error={errors.firstName?.message}
          />
          <Input 
            label="Apellidos" 
            placeholder="Pérez" 
            {...register('lastName')}
            error={errors.lastName?.message}
          />
        </div>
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
        <Input 
          label="Confirmar contraseña" 
          type="password" 
          placeholder="••••••••" 
          {...register('confirmPassword')}
          error={errors.confirmPassword?.message}
        />
        
        <div className="flex flex-col gap-1">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <input 
              type="checkbox" 
              {...register('consent')}
              className="mt-1 rounded border-gray-300 text-primary focus:ring-primary" 
            />
            <span>
              Acepto los <a href="#" className="font-medium text-primary hover:underline">Términos y Condiciones</a> y la <a href="#" className="font-medium text-primary hover:underline">Política de Privacidad</a>.
            </span>
          </div>
          {errors.consent && (
            <p className="text-xs text-error">{errors.consent.message}</p>
          )}
        </div>

        <Button 
          className="w-full" 
          size="lg" 
          type="submit" 
          isLoading={isSubmitting}
        >
          Crear Cuenta
        </Button>
      </form>

      <p className="text-center text-sm text-gray-600">
        ¿Ya tienes una cuenta?{' '}
        <Link to="/auth/login" className="font-medium text-primary hover:text-primary/80">
          Inicia Sesión
        </Link>
      </p>
    </div>
  );
};
