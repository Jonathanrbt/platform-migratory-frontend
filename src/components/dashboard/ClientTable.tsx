import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FileText } from 'lucide-react';
import type { Client } from '../../types/client';

interface ClientTableProps {
  clients: Client[];
  onViewDetails: (id: string) => void;
}

export const ClientTable = ({ clients, onViewDetails }: ClientTableProps) => {
  const getStatusVariant = (status: string): 'secondary' | 'success' | 'warning' | 'destructive' => {
    if (!status) return 'secondary';
    const s = status.toLowerCase();
    if (s.includes('aprobado')) return 'success';
    if (s.includes('revisión')) return 'warning';
    if (s.includes('subsanación') || s.includes('rechazado') || s.includes('error')) return 'destructive';
    return 'secondary';
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3">Nombre / Documento</th>
            <th className="px-6 py-3">Tipo</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3">Última Act.</th>
            <th className="px-6 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clients.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                No se encontraron clientes con los filtros actuales.
              </td>
            </tr>
          ) : (
            clients.map((client) => (
              <tr key={client.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">
                  <div className="flex flex-col">
                    <span>{client.Nombre || `${client.firstName} ${client.lastName}`}</span>
                    <span className="text-xs text-gray-500 font-normal">
                      {client.Documento || client.documentNumber || 'N/A'} • {client.Correo || client.email}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{client.Tipo || 'Individual'}</span>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={getStatusVariant(client.Estado || client.status || '')}>
                    {client.Estado || client.status || 'Desconocido'}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">
                  {client.lastUpdatedDate ? new Date(client.lastUpdatedDate).toLocaleDateString() : (client.createdAt ? new Date(client.createdAt).toLocaleDateString() : 'N/A')}
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm" onClick={() => onViewDetails(client.id)}>
                    <FileText size={16} className="mr-2" />
                    Ver
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
