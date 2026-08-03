import { Badge } from '../ui/Badge';
import { ChevronRight } from 'lucide-react';
import type { Client } from '../../types/client';

interface ClientTableProps {
  clients: Client[];
  onViewDetails: (id: string) => void;
}

export const ClientTable = ({ clients, onViewDetails }: ClientTableProps) => {
  const getStatusVariant = (status: string): 'secondary' | 'success' | 'warning' | 'destructive' | 'info' => {
    if (!status) return 'secondary';
    const s = status.toLowerCase();
    if (s.includes('aprobado')) return 'success';
    if (s.includes('proceso') || s.includes('revisión')) return 'info';
    if (s.includes('subsanación') || s.includes('rechazado') || s.includes('error')) return 'destructive';
    if (s.includes('incompleto')) return 'warning';
    return 'secondary';
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-muted uppercase bg-background border-b border-border">
          <tr>
            <th className="px-6 py-3">Nombre / Documento</th>
            <th className="px-6 py-3">Tipo</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3">Última Act.</th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {clients.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-muted">
                No se encontraron clientes con los filtros actuales.
              </td>
            </tr>
          ) : (
            clients.map((client) => (
              <tr
                key={client.id}
                onClick={() => onViewDetails(client.id)}
                className="bg-surface border-b border-border hover:bg-background transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4 font-medium text-foreground">
                  <div className="flex flex-col">
                    <span>{client.Nombre || `${client.firstName} ${client.lastName}`}</span>
                    <span className="text-xs text-muted font-normal">
                      {client.Documento || client.documentNumber || 'N/A'} • {client.Correo || client.email}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-muted">{client.Tipo || 'Individual'}</span>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={getStatusVariant(client.Estado || client.status || '')}>
                    {client.Estado || client.status || 'Desconocido'}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-muted text-sm">
                  {client.lastUpdatedDate ? new Date(client.lastUpdatedDate).toLocaleDateString() : (client.createdAt ? new Date(client.createdAt).toLocaleDateString() : 'N/A')}
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight size={20} className="text-muted group-hover:text-primary transition-colors ml-auto" />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
