import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { ClientTable } from '../../components/dashboard/ClientTable';
import { useClients } from '../../hooks/useClients';

export const LawyerDashboard = () => {
  const { data, isLoading, error } = useClients();

  if (error) {
    return <div className="p-8 text-error">Error al cargar clientes</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Panel de Abogado</h1>
        <p className="text-gray-500">Resumen de actividad y clientes.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Statistics cards... */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.total || 0}</div>
            <p className="text-xs text-gray-500">Clientes registrados</p>
          </CardContent>
        </Card>
        {/* Rest of the cards could be dynamic too */}
      </div>

      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Clientes Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="h-32 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <ClientTable 
              clients={data?.clients || []} 
              onViewDetails={(id) => console.log('View client', id)} 
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};
