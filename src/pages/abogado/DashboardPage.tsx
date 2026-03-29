import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { useLawyerDashboard } from '../../hooks/useLawyerDashboard';
import { FileText, Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const LawyerDashboard = () => {
  const { data, isLoading, error } = useLawyerDashboard();
  const navigate = useNavigate();

  if (error) {
    return <div className="p-8 text-error">Error al cargar el dashboard</div>;
  }

  const metrics = data?.metrics || { totalPendingReview: 0, inProcess: 0, requiresCorrection: 0 };
  const recentClients = data?.quickActions?.recentClients || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Panel de Control</h1>
        <p className="text-gray-500 mt-1">Resumen de estado de casos y actividad reciente.</p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map(i => (
            <Card key={i} className="animate-pulse h-32 bg-gray-50" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pendientes de Revisión</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{metrics.totalPendingReview}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">En Proceso</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{metrics.inProcess}</div>
            </CardContent>
          </Card>

          <Card className="border-error/20 bg-error/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-error">Requiere Subsanación</CardTitle>
              <AlertTriangle className="h-4 w-4 text-error" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-error">{metrics.requiresCorrection}</div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="h-32 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : recentClients.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No hay actividad reciente.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Cliente</th>
                    <th className="px-4 py-3">Estado</th>
                    <th className="px-4 py-3">Última Modificación</th>
                    <th className="px-4 py-3 rounded-tr-lg"></th>
                  </tr>
                </thead>
                <tbody>
                  {recentClients.map((client) => (
                    <tr 
                      key={client.id} 
                      onClick={() => navigate(`/abogado/expedientes/${client.id}`)}
                      className="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer group"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">{client.name}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {client.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {new Date(client.lastModified).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <ChevronRight size={20} className="text-gray-400 group-hover:text-primary transition-colors ml-auto" />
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