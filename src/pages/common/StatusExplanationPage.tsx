import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Clock, Search, AlertCircle, PlayCircle, CheckCircle2, XCircle, Archive } from 'lucide-react';

export const StatusExplanationPage = () => {
  const statuses = [
    {
      label: 'Registro incompleto',
      variant: 'warning',
      icon: Clock,
      description: 'Aún falta información esencial en tu perfil o documentos obligatorios por subir.',
      action: 'Completa el Wizard de solicitud.'
    },
    {
      label: 'En revisión por abogado',
      variant: 'info',
      icon: Search,
      description: 'Tu abogado está verificando que toda la documentación sea correcta y válida.',
      action: 'No requiere acción por tu parte.'
    },
    {
      label: 'Pendiente',
      variant: 'secondary',
      icon: AlertCircle,
      description: 'El expediente está listo pero a la espera de un evento externo o pago de tasas.',
      action: 'Revisa tus notificaciones.'
    },
    {
      label: 'En proceso',
      variant: 'info',
      icon: PlayCircle,
      description: 'Tu solicitud ha sido presentada ante las autoridades competentes.',
      action: 'El tiempo estimado depende de la administración.'
    },
    {
      label: 'Aprobado',
      variant: 'success',
      icon: CheckCircle2,
      description: '¡Enhorabuena! Tu solicitud ha sido resuelta favorablemente.',
      action: 'Descarga tu resolución oficial.'
    },
    {
      label: 'Rechazado',
      variant: 'destructive',
      icon: XCircle,
      description: 'La solicitud ha sido denegada. Consulta el motivo con tu abogado.',
      action: 'Puedes iniciar un proceso de recurso.'
    },
    {
      label: 'Archivado',
      variant: 'outline',
      icon: Archive,
      description: 'El expediente ha sido cerrado por inactividad o solicitud del cliente.',
      action: 'Contacta soporte para reactivarlo.'
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Estados y Mensajes</h1>
        <p className="text-gray-500">Guía visual de los posibles estados de tu expediente.</p>
      </div>

      <div className="grid gap-4">
        {statuses.map((s, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-gray-50`}>
                  <s.icon size={24} className="text-gray-400" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{s.label}</h3>
                    <Badge variant={s.variant as 'success' | 'warning' | 'destructive' | 'secondary'}>{s.label}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{s.description}</p>
                </div>
                <div className="md:w-48 pt-4 md:pt-0 border-t md:border-t-0 md:border-l md:pl-6">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Próximo Paso</span>
                   <p className="text-xs font-medium text-primary">{s.action}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
