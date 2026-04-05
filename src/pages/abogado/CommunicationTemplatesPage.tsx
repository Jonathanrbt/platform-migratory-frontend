import { Card, CardContent } from '../../components/ui/Card';
import { useLawyerDashboard, useUpdateAlertStatus } from '../../hooks/useLawyerDashboard';
import { Bell, FileSignature, AlertCircle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import type { DashboardAlert } from '../../types/dashboard';
import { useNavigate } from 'react-router-dom';

export const CommunicationTemplatesPage = () => {
  const { data, isLoading, error } = useLawyerDashboard();
  const { mutate: updateAlertStatus, isPending } = useUpdateAlertStatus();
  const navigate = useNavigate();

  if (error) {
    return <div className="p-8 text-error">Error al cargar las alertas</div>;
  }

  const alerts = data?.alerts || [];
  const newRequests = alerts.filter(a => a.type === 'NUEVA_SOLICITUD');
  const corrections = alerts.filter(a => a.type === 'SUBSANACION');

  const handleResolve = (alertId: string) => {
    updateAlertStatus({ alertId, status: 'REALIZADO' });
  };

  const renderAlertCard = (alert: DashboardAlert) => (
    <Card key={alert.id} className="overflow-hidden border-l-4 transition-all hover:shadow-md" style={{ borderLeftColor: alert.type === 'NUEVA_SOLICITUD' ? '#1F4FD8' : '#F5B700' }}>
      <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-900">{alert.name}</span>
            <span className="text-xs text-gray-500 whitespace-nowrap">
              {new Date(alert.date).toLocaleDateString()} {new Date(alert.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <p className="text-sm text-gray-600">{alert.message}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/abogado/expedientes/${alert.clientId}`)}
            className="text-gray-600 hover:text-primary hover:bg-primary/5"
          >
            <span className="hidden sm:inline mr-2">Revisar expediente</span>
            <ArrowRight size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleResolve(alert.id)}
            disabled={isPending}
            className="text-success hover:bg-success/10 hover:text-success"
          >
            {isPending ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
            <span className="ml-2 hidden sm:inline">Solucionada</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
          <Bell className="h-8 w-8 text-primary" />
          Centro de Alertas
        </h1>
        <p className="text-gray-500 mt-1">Gestiona las nuevas solicitudes y subsanaciones pendientes de revisión.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 items-start">
          {/* Columna: Nuevas Solicitudes */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FileSignature className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Nuevas Solicitudes</h2>
              <span className="ml-auto bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                {newRequests.length}
              </span>
            </div>

            {newRequests.length === 0 ? (
              <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-gray-500 text-sm">
                No hay nuevas solicitudes pendientes.
              </div>
            ) : (
              <div className="space-y-3">
                {newRequests.map(renderAlertCard)}
              </div>
            )}
          </div>

          {/* Columna: Subsanaciones */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-warning/10 p-2 rounded-lg">
                <AlertCircle className="h-5 w-5 text-warning" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Subsanaciones</h2>
              <span className="ml-auto bg-warning/10 text-warning-dark text-xs font-bold px-2 py-1 rounded-full text-yellow-600">
                {corrections.length}
              </span>
            </div>

            {corrections.length === 0 ? (
              <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-gray-500 text-sm">
                No hay subsanaciones pendientes.
              </div>
            ) : (
              <div className="space-y-3">
                {corrections.map(renderAlertCard)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
