import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Alert } from '../../components/ui/Alert';
import { Loader2 } from 'lucide-react';

const profileSchema = z.object({
  documentType: z.string().min(1, 'Selecciona un tipo de documento'),
  documentTypeOther: z.string().optional(),
  documentNumber: z.string().min(3, 'El número de documento es demasiado corto'),
}).refine((data) => {
  if (data.documentType === 'Otro' && (!data.documentTypeOther || data.documentTypeOther.trim() === '')) return false;
  return true;
}, {
  message: "Especifica el tipo de documento",
  path: ["documentTypeOther"],
});

type ProfileForm = z.infer<typeof profileSchema>;

export const CompleteProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { documentType: '' }
  });

  const selectedType = watch('documentType');

  const onSubmit = async (data: ProfileForm) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const finalType = data.documentType === 'Otro' ? data.documentTypeOther! : data.documentType;
      const response = await authService.completeProfile({
        documentType: finalType,
        documentNumber: data.documentNumber
      });
      
      // Redirección forzada para limpiar el estado y que ProtectedRoute re-evalue
      window.location.href = response.data.user.role === 'Cliente' ? '/cliente/dashboard' : '/abogado/dashboard';
    } catch (err: unknown) {
      console.error('Error completing profile:', err);
      const axiosError = err as { response?: { data?: { message?: string } } };
      setError(axiosError.response?.data?.message || 'Error al actualizar el perfil. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8 p-8 bg-surface rounded-xl shadow-sm border border-border">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground tracking-tight">Completa tu Perfil</h2>
        <p className="mt-2 text-sm text-muted">
          Hola {user?.firstName}, para continuar necesitamos validar tu identificación oficial.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
        {error && (
          <Alert variant="error" title="Error">
            {error}
          </Alert>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Tipo de Documento</label>
            <select
              {...register('documentType')}
              className={cn(
                "w-full px-3 py-2 bg-surface border rounded-md shadow-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors",
                errors.documentType ? "border-error" : "border-border"
              )}
            >
              <option value="">Seleccionar...</option>
              <option value="DNI">DNI</option>
              <option value="NIE">NIE</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="TIE">TIE</option>
              <option value="Otro">Otro</option>
            </select>
            {errors.documentType && <p className="mt-1 text-xs text-error font-medium">{errors.documentType.message}</p>}
          </div>

          {selectedType === 'Otro' && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-200">
              <Input
                label="Especifique tipo de documento"
                {...register('documentTypeOther')}
                error={errors.documentTypeOther?.message}
                placeholder="Ej: Cédula, ID Card..."
                autoFocus
              />
            </div>
          )}

          <Input
            label="Número de Documento"
            {...register('documentNumber')}
            error={errors.documentNumber?.message}
            placeholder="Ej: 12345678X"
          />
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full h-11 font-semibold"
        >
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          {isSubmitting ? 'Guardando...' : 'Finalizar y Continuar'}
        </Button>
      </form>
    </div>
  );
};

// Importación necesaria para cn
import { cn } from '../../utils/cn';
