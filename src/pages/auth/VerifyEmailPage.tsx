import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import { OTPInput } from 'input-otp';
import { toast } from 'sonner';

export const VerifyEmailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();
  
  const email = location.state?.email;
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (!email) {
      navigate('/auth/login', { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    
    setIsLoading(true);
    try {
      const response = await authService.verifyEmail({ email, code });
      const data = response.data as unknown as { token?: string };
      if (data && data.token) {
        const user = await loginWithToken(data.token);
        if (!user.documentType || !user.documentNumber) {
          navigate('/auth/complete-profile', { replace: true });
        } else {
          const redirectPath = (user.role === 'Abogado' || user.role === 'admin') 
            ? '/abogado/dashboard' 
            : '/cliente/dashboard';
          navigate(redirectPath, { replace: true });
        }
      } else {
        toast.success('Email verificado correctamente. Por favor inicia sesión.');
        navigate('/auth/login', { replace: true });
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Código inválido o expirado');
    } finally {
      setIsLoading(false);
    }
  };

  const onResend = async () => {
    if (timer > 0) return;
    try {
      await authService.resendVerification({ email });
      setTimer(60);
      toast.success('Código reenviado');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Error al reenviar el código');
    }
  };

  if (!email) return null;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Verifica tu correo</h2>
        <p className="mt-2 text-sm text-gray-600">
          Hemos enviado un código de 6 dígitos a <span className="font-medium">{email}</span>
        </p>
      </div>

      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="flex justify-center">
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

        <Button 
          className="w-full" 
          size="lg" 
          type="submit" 
          isLoading={isLoading}
          disabled={code.length !== 6}
        >
          Verificar Correo
        </Button>
      </form>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          ¿No recibiste el código?{' '}
          {timer > 0 ? (
            <span className="text-gray-400">Reenviar en {timer}s</span>
          ) : (
            <button 
              type="button"
              onClick={onResend}
              className="font-medium text-primary hover:text-primary/80"
            >
              Reenviar código
            </button>
          )}
        </p>
      </div>
      
      <div className="text-center">
        <Link to="/auth/login" className="text-sm font-medium text-primary hover:text-primary/80">
          Volver a iniciar sesión
        </Link>
      </div>
    </div>
  );
};
