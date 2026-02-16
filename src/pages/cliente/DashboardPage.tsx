import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { useAuth } from '../../hooks/useAuth';
import { useClientProfile } from '../../hooks/useClients';
import { useNavigate } from 'react-router-dom';
import { Loader2, MessageSquare, AlertCircle, CheckCircle2, UserPlus } from 'lucide-react';
import type { ClientStatus } from '../../types/client';

const getStatusConfig = (status: ClientStatus) => {
  switch (status) {
    case 'Registro incompleto':
      return { 
        badge: 'warning' as const, 
        progress: 20, 
        message: 'Completa tu información personal para continuar con el proceso.',
        cta: 'Completar Perfil'
      };
    case 'En revisión por abogado':
      return { 
        badge: 'info' as const, 
        progress: 50, 
        message: 'Tus documentos están siendo revisados por nuestro equipo legal.',
        cta: 'Ver mis documentos'
      };
    case 'En proceso':
      return { 
        badge: 'success' as const, 
        progress: 80, 
        message: 'Tu trámite legal está en curso ante las autoridades.',
        cta: 'Ver estado detallado'
      };
    case 'Aprobado':
      return { 
        badge: 'success' as const, 
        progress: 100, 
        message: '¡Felicidades! Tu proceso de regularización ha sido aprobado.',
        cta: 'Descargar resolución'
      };
    case 'Rechazado':
      return { 
        badge: 'destructive' as const, 
        progress: 100, 
        message: 'Tu solicitud ha sido rechazada. Por favor, revisa las observaciones.',
        cta: 'Ver observaciones'
      };
    default:
      return { 
        badge: 'warning' as const, 
        progress: 0, 
        message: 'Cargando información...',
        cta: 'Continuar'
      };
  }
};

export const ClientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const { data: client, isLoading, error } = useClientProfile();

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Si no hay perfil de cliente, mostramos pantalla de bienvenida/registro
  if (!client) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-6">
        <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-primary">
          <UserPlus size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Bienvenido, {user?.firstName}</h2>
          <p className="text-gray-500">
            Aún no has iniciado tu proceso de regularización. 
            Haz clic en el botón de abajo para comenzar a configurar tu expediente.
          </p>
        </div>
        <Button size="lg" onClick={() => navigate('/cliente/wizard')}>
          Empezar Solicitud
        </Button>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="error" title="Error">
        No pudimos cargar la información de tu perfil. Por favor, intenta de nuevo más tarde.
      </Alert>
    );
  }

  const statusConfig = getStatusConfig(client.status);
  const pendingNotes = client.validations?.pendingNotesCount || 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Hola, {user?.firstName || 'Usuario'} 👋
        </h1>
        <p className="text-gray-500">Bienvenido a tu panel de control migratorio.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle>Estado de tu Solicitud</CardTitle>
            <Badge variant={statusConfig.badge}>{client.status}</Badge>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Progreso del trámite</span>
                <span className="font-bold text-primary">{statusConfig.progress}%</span>
              </div>
              <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div 
                  className="h-full bg-primary transition-all duration-500 ease-in-out" 
                  style={{ width: `${statusConfig.progress}%` }}
                />
              </div>
            </div>

            <Alert 
              variant={client.status === 'Registro incompleto' ? 'warning' : 'default'} 
              className="border-l-4"
            >
              <div className="flex gap-3">
                {client.status === 'Aprobado' ? (
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                )}
                <p className="text-sm font-medium">{statusConfig.message}</p>
              </div>
            </Alert>

            <Button 
              className="w-full h-12 text-lg font-semibold" 
              onClick={() => {
                if (client.status === 'Registro incompleto') navigate('/cliente/wizard');
                else navigate('/cliente/documentos');
              }}
            >
              {statusConfig.cta}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Observaciones
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingNotes > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Tienes <span className="font-bold text-error">{pendingNotes}</span> observaciones pendientes por resolver.
                  </p>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate('/cliente/documentos')}>
                    Ver observaciones
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">No tienes observaciones pendientes en este momento.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                Validaciones AI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className={`h-2.5 w-2.5 rounded-full ${
                  client.validations?.lastValidationStatus === 'Correcto' ? 'bg-success' : 'bg-gray-300'
                }`} />
                <span className="text-sm font-medium">
                  {client.validations?.lastValidationStatus || 'Sin validaciones recientes'}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
