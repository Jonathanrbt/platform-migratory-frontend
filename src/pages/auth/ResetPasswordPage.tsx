import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { authService } from '../../services/authService';
import { OTPInput } from 'input-otp';
import { toast } from 'sonner';

const schema = z.object({
  newPassword: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof schema>;

export const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password', { replace: true });
    }
  }, [email, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    if (code.length !== 6) {
      setError('Por favor ingresa el código de verificación completo');
      return;
    }
    
    try {
      setError(null);
      await authService.resetPassword({ 
        email, 
        code, 
        newPassword: data.newPassword 
      });
      toast.success('Contraseña actualizada correctamente');
      navigate('/auth/login', { replace: true });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Error al restablecer la contraseña');
    }
  };

  if (!email) return null;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Restablecer contraseña</h2>
        <p className="mt-2 text-sm text-gray-600">
          Ingresa el código que enviamos a <span className="font-medium">{email}</span> y tu nueva contraseña
        </p>
      </div>

      {error ? (
        <div className="p-3 bg-error/10 border border-error/20 text-error text-sm rounded-md text-center">
          {error}
        </div>
      ) : null}

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col items-center gap-2">
          <label className="block text-sm font-medium text-gray-700 w-full text-left">Código de verificación</label>
          <OTPInput
            maxLength={6}
            value={code}
            onChange={setCode}
            render={({ slots }) => (
              <div className="flex gap-2">
                {slots.map((slot, index) => (
                  <div key={index} className={`w-12 h-14 text-2xl flex items-center justify-center border rounded-md ${slot.isActive ? 'border-primary ring-2 ring-primary/20' : 'border-gray-300'}`}>
                    {slot.char !== null ? slot.char : ''}
                  </div>
                ))}
              </div>
            )}
          />
        </div>

        <div className="space-y-4">
          <Input 
            label="Nueva contraseña" 
            type="password" 
            placeholder="••••••••"
            {...register('newPassword')}
            error={errors.newPassword?.message}
          />
          <Input 
            label="Confirmar nueva contraseña" 
            type="password" 
            placeholder="••••••••"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />
        </div>
        
        <Button 
          className="w-full" 
          size="lg" 
          type="submit" 
          isLoading={isSubmitting}
        >
          Guardar nueva contraseña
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
