import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FileText } from 'lucide-react';
import type { Client } from '../../types/client';
import { cn } from '../../utils/cn';

interface ClientTableProps {
  clients: Client[];
  onViewDetails: (id: string) => void;
}

export const ClientTable = ({ clients, onViewDetails }: ClientTableProps) => {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      case 'Inactive': return 'destructive';
      default: return 'secondary';
    }
  };

  const getRiesgoColor = (riesgo?: string) => {
    switch (riesgo) {
      case 'Alto': return 'text-error';
      case 'Medio': return 'text-warning';
      case 'Bajo': return 'text-success';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3">Nombre</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3">Riesgo IA</th>
            <th className="px-6 py-3">Creado el</th>
            <th className="px-6 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} className="bg-white border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">
                <div className="flex flex-col">
                  <span>{client.firstName} {client.lastName}</span>
                  <span className="text-xs text-gray-500 font-normal">{client.email}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Badge variant={getStatusVariant(client.status) as 'success' | 'warning' | 'destructive' | 'secondary'}>
                  {client.status}
                </Badge>
              </td>
              <td className={cn("px-6 py-4 font-semibold", getRiesgoColor(client.riesgoIA))}>
                {client.riesgoIA || 'No calculado'}
              </td>
              <td className="px-6 py-4 text-gray-500">
                {new Date(client.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 text-right">
                <Button variant="ghost" size="sm" onClick={() => onViewDetails(client.id)}>
                  <FileText size={16} className="mr-2" />
                  Ver
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
