import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../hooks/useAuth';
import { useClientProfile, useClientProgress, useSubmitApplication } from '../../hooks/useClients';
import { useNavigate } from 'react-router-dom';
import { Loader2, MessageSquare, AlertCircle, CheckCircle2, Send, FileText, Upload } from 'lucide-react';
import type { ClientStatus } from '../../types/client';

const getStatusConfig = (status: ClientStatus | undefined) => {
  if (!status) {
    return {
      badge: 'warning' as const,
      message: 'Comienza a completar tu expediente para iniciar el proceso.',
    };
  }
  switch (status) {
    case 'Registro incompleto':
      return { 
        badge: 'warning' as const, 
        message: 'Completa tu información personal para continuar con el proceso.',
      };
    case 'Requiere subsanación':
      return { 
        badge: 'warning' as const, 
        message: 'Tus documentos requieren correcciones. Revisa las observaciones.',
      };
    case 'En revisión por abogado':
      return { 
        badge: 'info' as const, 
        message: 'Tus documentos están siendo revisados por nuestro equipo legal.',
      };
    case 'En proceso':
      return { 
        badge: 'success' as const, 
        message: 'Tu trámite legal está en curso ante las autoridades.',
      };
    case 'Aprobado':
      return { 
        badge: 'success' as const, 
        message: '¡Felicidades! Tu proceso de regularización ha sido aprobado.',
      };
    case 'Rechazado':
      return { 
        badge: 'destructive' as const, 
        message: 'Tu solicitud ha sido rechazada. Por favor, revisa las observaciones.',
      };
    default:
      return { 
        badge: 'warning' as const, 
        message: 'Cargando información...',
      };
  }
};

export const ClientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { data: client, isLoading: isClientLoading, error } = useClientProfile();

  // Si no hay cliente, no habilitamos la consulta y el progreso será 0
  const { data: progressData, isLoading: isProgressLoading } = useClientProgress(client?.id);
  const { mutate: submitApplication, isPending: isSubmitting } = useSubmitApplication();

  if (isClientLoading || (client && isProgressLoading)) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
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

  // Progreso por defecto si no hay datos
  const progress = progressData || { formProgress: 0, docsProgress: 0, totalProgress: 0 };
  const statusConfig = getStatusConfig(client?.status);
  const pendingNotes = client?.validations?.pendingNotesCount || 0;

  const handleSubmit = () => {
    setSubmitError(null);
    if (client?.id) {
      submitApplication(client.id, {
        onSuccess: () => {
          setIsSubmitModalOpen(false);
        },
        onError: (err: unknown) => {
          const error = err as { response?: { data?: { message?: string } }; message?: string };
          setSubmitError(error.response?.data?.message || error.message || 'Error al enviar la solicitud');
        }
      });
    }
  };
  const isEditable = !client?.status || ['Registro incompleto', 'Requiere subsanación', 'Rechazado'].includes(client.status);
  const showWizardButton = isEditable && progress.formProgress < 50;
  const showDocsButton = isEditable && progress.docsProgress < 50;
  const showSubmitButton = isEditable && progress.totalProgress === 100;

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
            <Badge variant={statusConfig.badge}>{client?.status || 'Sin iniciar'}</Badge>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            
            {/* Progreso Total */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Progreso General</span>
                  <span className="font-bold text-primary">{progress.totalProgress}%</span>
                </div>
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                  <div 
                    className="h-full bg-primary transition-all duration-500 ease-in-out" 
                    style={{ width: `${progress.totalProgress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Formulario</span>
                    <span>{progress.formProgress}/50%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-500" 
                      style={{ width: `${(progress.formProgress / 50) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Documentos</span>
                    <span>{progress.docsProgress}/50%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all duration-500" 
                      style={{ width: `${(progress.docsProgress / 50) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <Alert 
              variant={client?.status === 'Registro incompleto' || !client ? 'warning' : 'default'} 
              className="border-l-4"
            >
              <div className="flex gap-3">
                {client?.status === 'Aprobado' ? (
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                )}
                <p className="text-sm font-medium">{statusConfig.message}</p>
              </div>
            </Alert>

            {/* Acciones Dinámicas */}
            <div className="flex flex-col gap-3">
              {showWizardButton && (
                <Button 
                  className="w-full h-12 text-lg font-semibold" 
                  onClick={() => navigate('/cliente/wizard')}
                  variant="outline"
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Completar Formulario
                </Button>
              )}

              {showDocsButton && (
                <Button 
                  className="w-full h-12 text-lg font-semibold" 
                  onClick={() => navigate('/cliente/documentos')}
                  variant="outline"
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Subir Documentos
                </Button>
              )}

              {showSubmitButton && (
                <Button 
                  className="w-full h-12 text-lg font-semibold bg-success text-white hover:bg-success/90 border-0" 
                  onClick={() => setIsSubmitModalOpen(true)}
                >
                  <Send className="mr-2 h-5 w-5" />
                  Enviar Solicitud
                </Button>
              )}
              
              {!isEditable && client?.status !== 'Aprobado' && (
                <Button 
                  className="w-full h-12 text-lg font-semibold" 
                  onClick={() => navigate('/cliente/documentos')}
                  variant="secondary"
                >
                  Ver mis documentos
                </Button>
              )}
            </div>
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
                  client?.validations?.lastValidationStatus === 'Correcto' ? 'bg-success' : 'bg-gray-300'
                }`} />
                <span className="text-sm font-medium">
                  {client?.validations?.lastValidationStatus || 'Sin validaciones recientes'}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={isSubmitModalOpen}
        onClose={() => !isSubmitting && setIsSubmitModalOpen(false)}
        onConfirm={handleSubmit}
        title="Enviar Solicitud"
        confirmText={isSubmitting ? 'Enviando...' : 'Sí, enviar solicitud'}
        isConfirmDisabled={isSubmitting}
      >
        <div className="space-y-6">
          {submitError && (
            <Alert variant="error" title="Error">
              {submitError}
            </Alert>
          )}
          <div className="bg-warning/10 text-warning p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">
              Atención: Después de enviar tu solicitud, no podrás hacer cambios en tus datos ni subir nuevos documentos hasta que sean revisados por un abogado.
            </p>
          </div>
          <p className="text-gray-600 text-sm">
            ¿Estás seguro de que deseas enviar tu expediente a revisión?
          </p>
        </div>
      </Modal>
    </div>
  );
};
