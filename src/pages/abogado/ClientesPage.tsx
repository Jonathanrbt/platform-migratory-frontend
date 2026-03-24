import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { ClientTable } from '../../components/dashboard/ClientTable';
import { useClients, useClientStats } from '../../hooks/useClients';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Search, X } from 'lucide-react';

export const ClientesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Extract params from URL with defaults
  const page = parseInt(searchParams.get('page') || '1', 10);
  const searchParam = searchParams.get('search') || '';
  const statusParam = searchParams.get('status') || '';
  const typeParam = searchParams.get('type') || '';

  // Local state for search input to prevent aggressive re-fetching on every keystroke
  const [searchInput, setSearchInput] = useState(searchParam);

  // Queries
  const { data, isLoading, error } = useClients(page, 20, searchParam, statusParam, typeParam);
  const stats = useClientStats(searchParam, typeParam);

  // Update local search input when URL param changes (e.g. back button)
  useEffect(() => {
    setSearchInput(searchParam);
  }, [searchParam]);

  // Handlers for URL updates
  const updateParams = useCallback((newParams: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    // Reset page to 1 if we change filters
    if (!newParams.page && (newParams.search !== undefined || newParams.status !== undefined || newParams.type !== undefined)) {
        params.set('page', '1');
    }
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  // 2. Efecto de Debounce para la búsqueda en tiempo real
  useEffect(() => {
    // Si el input local es igual al de la URL, no hacemos nada (evita bucles)
    if (searchInput === searchParam) return;

    const timeoutId = setTimeout(() => {
      updateParams({ search: searchInput });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchInput, searchParam, updateParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ search: searchInput });
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  };

  if (error) {
    return <div className="p-8 text-error">Error al cargar clientes</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Directorio de Clientes</h1>
        <p className="text-gray-500">Gestión y listado de todos los expedientes.</p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card onClick={() => updateParams({ status: '' })} className={`cursor-pointer transition-colors hover:border-primary ${!statusParam ? 'border-primary shadow-sm' : ''}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Todos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card onClick={() => updateParams({ status: 'En revisión por abogado' })} className={`cursor-pointer transition-colors hover:border-warning ${statusParam === 'En revisión por abogado' ? 'border-warning shadow-sm' : ''}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-warning">En Revisión</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enRevision}</div>
          </CardContent>
        </Card>
        <Card onClick={() => updateParams({ status: 'Requiere subsanación' })} className={`cursor-pointer transition-colors hover:border-error ${statusParam === 'Requiere subsanación' ? 'border-error shadow-sm' : ''}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-error">Req. Subsanación</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.requiereSubsanacion}</div>
          </CardContent>
        </Card>
        <Card onClick={() => updateParams({ status: 'Aprobado' })} className={`cursor-pointer transition-colors hover:border-success ${statusParam === 'Aprobado' ? 'border-success shadow-sm' : ''}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-success">Aprobados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.aprobados}</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Table Card with Filters */}
      <Card className="col-span-4 shadow-sm border-gray-200">
        <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
          <div className="flex flex-col xl:flex-row gap-4 xl:items-center justify-between">
            <CardTitle className="text-lg whitespace-nowrap">Expedientes {data?.total !== undefined ? `(${data.total})` : ''}</CardTitle>
            
            <div className="flex flex-col md:flex-row gap-3 w-full">
              {/* Search Form */}
              <form onSubmit={handleSearch} className="relative w-full md:flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="text"
                  placeholder="Buscar por nombre, documento o email..."
                  className="pl-9 bg-white w-full"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
              </form>

              {/* Status Filter */}
              <select 
                className="flex h-10 w-full md:w-48 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shrink-0"
                value={statusParam}
                onChange={(e) => updateParams({ status: e.target.value })}
              >
                <option value="">Todos los estados</option>
                <option value="Registro incompleto">Registro incompleto</option>
                <option value="En revisión por abogado">En revisión por abogado</option>
                <option value="Requiere subsanación">Requiere subsanación</option>
                <option value="En proceso">En proceso</option>
                <option value="Aprobado">Aprobado</option>
                <option value="Rechazado">Rechazado</option>
              </select>

              {/* Type Filter */}
              <select 
                className="flex h-10 w-full md:w-48 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shrink-0"
                value={typeParam}
                onChange={(e) => updateParams({ type: e.target.value })}
              >
                <option value="">Todos los tipos</option>
                <option value="individual">Individual</option>
                <option value="cabeza de familia">Cabeza de Familia</option>
                <option value="miembro">Miembro</option>
              </select>

              {/* Clear Filters Button */}
              {(searchParam || statusParam || typeParam) && (
                <Button variant="ghost" onClick={clearFilters} className="px-3 text-gray-500 hover:text-gray-900 shrink-0">
                  <X className="h-4 w-4 mr-2" />
                  Limpiar
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <ClientTable 
                clients={data?.clients || []} 
                onViewDetails={(id) => navigate(`/abogado/expedientes/${id}`)} 
              />
              
              {/* Pagination Controls */}
              {data && Math.ceil(data.total / 20) > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
                  <span className="text-sm text-gray-700">
                    Mostrando página <span className="font-semibold">{page}</span> de <span className="font-semibold">{Math.ceil(data.total / 20)}</span>
                  </span>
                  <div className="space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => updateParams({ page: (page - 1).toString() })}
                      disabled={page <= 1}
                    >
                      Anterior
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => updateParams({ page: (page + 1).toString() })}
                      disabled={page >= Math.ceil(data.total / 20)}
                    >
                      Siguiente
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
