import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DocumentCard } from '../../components/documents/DocumentCard';
import { MessageSquare, Save } from 'lucide-react';

export const ExpedientePage = () => {
  const [status, setStatus] = useState('En revisión');
  
  const clientInfo = {
    name: 'Maria Gomez',
    email: 'maria@example.com',
    nacionalidad: 'Venezuela',
    phone: '+34 600 000 000',
    direccion: 'Calle Mayor 1, Madrid',
  };

  const documents = [
    { title: 'Pasaporte', documentType: 'PASAPORTE' as const, status: 'Correcto' as const, fileName: 'pasaporte.pdf' },
    { title: 'Antecedentes', documentType: 'ANTECEDENTES_PENALES' as const, status: 'Correcto' as const, fileName: 'penales.pdf' },
    { title: 'Padrón', documentType: 'CERTIFICADO_EMPADRONAMIENTO' as const, status: 'Error IA' as const, errorMessage: 'Caducado hace más de 3 meses.' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{clientInfo.name}</h1>
            <Badge variant="info">ID: EXP-2026-001</Badge>
          </div>
          <p className="text-gray-500">Expediente completo del cliente.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="text-error border-error hover:bg-red-50">Archivar</Button>
          <Button className="gap-2">
            <Save size={18} />
            Guardar Cambios
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Columna Izquierda: Info y Estado */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información del Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-1">
                <span className="text-gray-500">Email:</span>
                <span className="font-medium">{clientInfo.email}</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <span className="text-gray-500">Nacionalidad:</span>
                <span className="font-medium">{clientInfo.nacionalidad}</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <span className="text-gray-500">Teléfono:</span>
                <span className="font-medium">{clientInfo.phone}</span>
              </div>
              <div className="space-y-1">
                <span className="text-gray-500">Dirección:</span>
                <p className="font-medium">{clientInfo.direccion}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cambiar Estado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-10 rounded-md border border-gray-300 px-3 text-sm focus:ring-2 focus:ring-primary outline-none"
              >
                <option value="En revisión">En revisión</option>
                <option value="Pendiente">Pendiente</option>
                <option value="En proceso">En proceso</option>
                <option value="Aprobado">Aprobado</option>
                <option value="Rechazado">Rechazado</option>
              </select>
              <p className="text-xs text-gray-500">
                Cambiar el estado enviará una notificación automática al cliente vía Email y WhatsApp.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Columna Derecha: Documentos y Notas */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Documentación</CardTitle>
              <Badge variant="secondary">{documents.length} Archivos</Badge>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {documents.map((doc, i) => (
                <DocumentCard key={i} {...doc} />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare size={20} className="text-primary" />
                Notas Internas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 h-48 overflow-y-auto pr-2">
                <div className="bg-gray-50 p-3 rounded-lg space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-primary">Abogado Principal</span>
                    <span className="text-[10px] text-gray-400 font-medium">Ayer, 14:20</span>
                  </div>
                  <p className="text-sm">Falta el padrón actualizado. He avisado al cliente.</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-primary">Sistema IA</span>
                    <span className="text-[10px] text-gray-400 font-medium">Hoy, 09:15</span>
                  </div>
                  <p className="text-sm">Pasaporte validado. Coincide con datos del registro.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Escribe una nota interna..."
                  className="flex-1 h-10 border rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
                <Button size="sm">Enviar</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
