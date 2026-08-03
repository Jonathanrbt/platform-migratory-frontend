import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { Clock, Search, AlertCircle, PlayCircle, CheckCircle2, XCircle, Archive } from 'lucide-react';

export const StatusExplanationPage = () => {
  const statuses = [
    {
      label: 'Registro incompleto',
      variant: 'warning' as const,
      icon: Clock,
      description: 'Aún falta información esencial en tu perfil o documentos obligatorios por subir.',
      action: 'Completa el Wizard de solicitud.'
    },
    {
      label: 'En revisión por abogado',
      variant: 'info' as const,
      icon: Search,
      description: 'Tu abogado está verificando que toda la documentación sea correcta y válida.',
      action: 'No requiere acción por tu parte.'
    },
    {
      label: 'Pendiente',
      variant: 'secondary' as const,
      icon: AlertCircle,
      description: 'El expediente está listo pero a la espera de un evento externo o pago de tasas.',
      action: 'Revisa tus notificaciones.'
    },
    {
      label: 'En proceso',
      variant: 'info' as const,
      icon: PlayCircle,
      description: 'Tu solicitud ha sido presentada ante las autoridades competentes.',
      action: 'El tiempo estimado depende de la administración.'
    },
    {
      label: 'Aprobado',
      variant: 'success' as const,
      icon: CheckCircle2,
      description: '¡Enhorabuena! Tu solicitud ha sido resuelta favorablemente.',
      action: 'Descarga tu resolución oficial.'
    },
    {
      label: 'Rechazado',
      variant: 'destructive' as const,
      icon: XCircle,
      description: 'La solicitud ha sido denegada. Consulta el motivo con tu abogado.',
      action: 'Puedes iniciar un proceso de recurso.'
    },
    {
      label: 'Archivado',
      variant: 'outline' as const,
      icon: Archive,
      description: 'El expediente ha sido cerrado por inactividad o solicitud del cliente.',
      action: 'Contacta soporte para reactivarlo.'
    }
  ];

  return (
    <div className="min-h-screen bg-background px-4 py-10">
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Estados y Mensajes</h1>
            <p className="text-muted mt-1">Guía visual de los posibles estados de tu expediente.</p>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid gap-4">
          {statuses.map((s) => (
            <Card key={s.label}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-primary/10 text-primary">
                    <s.icon size={22} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">{s.label}</h3>
                      <Badge variant={s.variant}>{s.label}</Badge>
                    </div>
                    <p className="text-sm text-muted">{s.description}</p>
                  </div>
                  <div className="md:w-48 pt-4 md:pt-0 border-t border-border md:border-t-0 md:border-l md:pl-6">
                    <span className="text-[10px] font-semibold text-muted uppercase tracking-wider block mb-1">Próximo Paso</span>
                    <p className="text-xs font-medium text-primary">{s.action}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
