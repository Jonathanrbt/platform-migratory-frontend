import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { authService } from '../../services/authService';
import { toast } from 'sonner';

const schema = z.object({
  email: z.string().email('Correo electrónico inválido'),
});

type FormValues = z.infer<typeof schema>;

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      setError(null);
      await authService.forgotPassword(data);
      toast.success('Se han enviado las instrucciones a tu correo');
      navigate('/reset-password', { state: { email: data.email } });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Error al procesar la solicitud');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Recuperar contraseña</h2>
        <p className="mt-2 text-sm text-gray-600">
          Ingresa tu correo y te enviaremos un código para restablecerla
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
        
        <Button 
          className="w-full" 
          size="lg" 
          type="submit" 
          isLoading={isSubmitting}
        >
          Enviar instrucciones
        </Button>
      </form>

      <p className="text-center text-sm text-gray-600">
        ¿Recordaste tu contraseña?{' '}
        <Link to="/auth/login" className="font-medium text-primary hover:text-primary/80">
          Inicia Sesión
        </Link>
      </p>
    </div>
  );
};
