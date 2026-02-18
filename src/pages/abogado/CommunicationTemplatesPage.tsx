import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const CommunicationTemplatesPage = () => {
  const templates = [
    {
      type: 'Email',
      icon: Mail,
      title: 'Registro Incompleto',
      subject: 'Acción requerida: Completa tu solicitud en Platform Migratory',
      body: 'Hola [Nombre],\n\nHemos notado que aún no has terminado de completar tu perfil. Para poder procesar tu solicitud de regularización, necesitamos que adjuntes los documentos faltantes...\n\nSaludos,\nEl equipo de Migratory',
    },
    {
      type: 'WhatsApp',
      icon: MessageSquare,
      title: 'Cambio de Estado',
      body: 'Hola [Nombre]! Te informamos que tu expediente ha pasado al estado: [Estado]. Puedes consultar los detalles en tu panel de control. ⚖️',
    },
    {
      type: 'WhatsApp',
      icon: MessageSquare,
      title: 'Recordatorio Cita',
      body: 'Hola [Nombre]! Recuerda que tienes una cita con tu abogado mañana a las [Hora]. No olvides traer tu pasaporte original. ✅',
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Comunicación</h1>
        <p className="text-gray-500">Plantillas visuales para notificaciones automáticas.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {templates.map((template, i) => (
          <Card key={i} className="overflow-hidden border-l-4" style={{ borderLeftColor: template.type === 'Email' ? '#1F4FD8' : '#2DBE60' }}>
            <CardHeader className="bg-gray-50/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <template.icon size={18} className={template.type === 'Email' ? 'text-primary' : 'text-success'} />
                  <span className="font-bold text-sm uppercase tracking-wider text-gray-500">{template.type}</span>
                </div>
                <Badge variant={template.type === 'Email' ? 'default' : 'success'}>Activo</Badge>
              </div>
              <CardTitle className="text-lg mt-2">{template.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {template.subject && (
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gray-400 uppercase">Asunto</span>
                  <p className="text-sm font-medium bg-gray-50 p-2 rounded border">{template.subject}</p>
                </div>
              )}
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase">Mensaje</span>
                <div className="text-sm bg-gray-50 p-3 rounded border whitespace-pre-wrap font-mono text-gray-600">
                  {template.body}
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Send size={14} />
                  Probar Envío
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
