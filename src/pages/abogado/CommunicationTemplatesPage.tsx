import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { useLawyerDashboard, useUpdateAlertStatus } from '../../hooks/useLawyerDashboard';
import { Bell, FileSignature, AlertCircle, CheckCircle2, Loader2, ArrowRight, Inbox } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { LoadingScreen } from '../../components/ui/LoadingScreen';
import type { DashboardAlert } from '../../types/dashboard';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';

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

  const renderAlertCard = (alert: DashboardAlert) => {
    const isRequest = alert.type === 'NUEVA_SOLICITUD';
    return (
      <Card
        key={alert.id}
        className={cn(
          'overflow-hidden transition-shadow hover:shadow-md',
          isRequest ? 'bg-primary/5 border-primary/20' : 'bg-warning/5 border-warning/25'
        )}
      >
        <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-foreground">{alert.name}</span>
              <span className="text-xs text-muted whitespace-nowrap">
                {new Date(alert.date).toLocaleDateString()} {new Date(alert.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <p className="text-sm text-muted">{alert.message}</p>
            <Badge variant={isRequest ? 'info' : 'warning'}>
              {isRequest ? 'Nueva solicitud' : 'Subsanación'}
            </Badge>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(`/abogado/expedientes/${alert.clientId}`)}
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
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground flex items-center gap-2">
          <Bell className="h-7 w-7 text-primary" />
          Centro de Alertas
        </h1>
        <p className="text-muted mt-1">Gestiona las nuevas solicitudes y subsanaciones pendientes de revisión.</p>
      </div>

      {isLoading ? (
        <LoadingScreen fullScreen={false} message="Cargando alertas..." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FileSignature className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Nuevas Solicitudes</h2>
              <span className="ml-auto bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                {newRequests.length}
              </span>
            </div>

            {newRequests.length === 0 ? (
              <Card>
                <EmptyState
                  icon={<Inbox size={18} />}
                  title="Sin nuevas solicitudes"
                  description="No hay nuevas solicitudes pendientes."
                />
              </Card>
            ) : (
              <div className="space-y-3">
                {newRequests.map(renderAlertCard)}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-warning/10 p-2 rounded-lg">
                <AlertCircle className="h-5 w-5 text-warning" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Subsanaciones</h2>
              <span className="ml-auto bg-warning/10 text-warning text-xs font-bold px-2 py-1 rounded-full">
                {corrections.length}
              </span>
            </div>

            {corrections.length === 0 ? (
              <Card>
                <EmptyState
                  icon={<Inbox size={18} />}
                  title="Sin subsanaciones"
                  description="No hay subsanaciones pendientes."
                />
              </Card>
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
