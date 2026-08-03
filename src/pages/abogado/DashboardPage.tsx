import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingScreen } from '../../components/ui/LoadingScreen';
import { useLawyerDashboard } from '../../hooks/useLawyerDashboard';
import { FileText, Clock, AlertTriangle, ChevronRight, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const getStatusVariant = (status: string): 'secondary' | 'success' | 'warning' | 'destructive' | 'info' => {
  const s = status.toLowerCase();
  if (s.includes('aprobado')) return 'success';
  if (s.includes('proceso') || s.includes('revisión')) return 'info';
  if (s.includes('subsanación') || s.includes('rechazado')) return 'destructive';
  if (s.includes('incompleto')) return 'warning';
  return 'secondary';
};

export const LawyerDashboard = () => {
  const { data, isLoading, error } = useLawyerDashboard();
  const navigate = useNavigate();

  if (error) {
    return <div className="p-8 text-error">Error al cargar el dashboard</div>;
  }

  if (isLoading) {
    return <LoadingScreen fullScreen={false} message="Cargando tu panel..." />;
  }

  const metrics = data?.metrics || { totalPendingReview: 0, inProcess: 0, requiresCorrection: 0 };
  const recentClients = data?.quickActions?.recentClients || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Panel de Control</h1>
        <p className="text-muted mt-1">Resumen de estado de casos y actividad reciente.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted">Pendientes de Revisión</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-foreground">{metrics.totalPendingReview}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted">En Proceso</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-foreground">{metrics.inProcess}</div>
          </CardContent>
        </Card>

        <Card className="border-error/25 bg-error/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-error">Requiere Subsanación</CardTitle>
            <AlertTriangle className="h-4 w-4 text-error" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-error">{metrics.requiresCorrection}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentClients.length === 0 ? (
            <EmptyState
              icon={<Inbox size={20} />}
              title="No hay actividad reciente"
              description="Cuando haya movimientos en los expedientes aparecerán aquí."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted uppercase bg-background border-b border-border">
                  <tr>
                    <th className="px-6 py-3">Cliente</th>
                    <th className="px-6 py-3">Estado</th>
                    <th className="px-6 py-3">Última Modificación</th>
                    <th className="px-6 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {recentClients.map((client) => (
                    <tr
                      key={client.id}
                      onClick={() => navigate(`/abogado/expedientes/${client.id}`)}
                      className="border-b border-border hover:bg-background/80 cursor-pointer group"
                    >
                      <td className="px-6 py-4 font-medium text-foreground">{client.name}</td>
                      <td className="px-6 py-4">
                        <Badge variant={getStatusVariant(client.status)}>{client.status}</Badge>
                      </td>
                      <td className="px-6 py-4 text-muted">
                        {new Date(client.lastModified).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <ChevronRight size={20} className="text-muted group-hover:text-primary transition-colors ml-auto" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
