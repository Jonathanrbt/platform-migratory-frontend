import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { lawyerService } from '../../services/lawyerService';
import type { ReviewStatus } from '../../types/lawyer';
import { toast } from 'sonner';

interface ReviewPanelProps {
  clientId: string;
  initialStatus: string;
  onStatusChange?: (newStatus: string) => void;
}

export function ReviewPanel({ clientId, initialStatus, onStatusChange }: ReviewPanelProps) {
  const [status, setStatus] = useState<string>(initialStatus);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isNoteSent, setIsNoteSent] = useState<boolean>(initialStatus === 'Requiere subsanación');

  const handleSubmit = async () => {
    if (status === 'Requiere subsanación' && !isNoteSent && !note.trim()) {
      setError('La nota es obligatoria para solicitar subsanación.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await lawyerService.updateReviewStatus(clientId, status as ReviewStatus, status === 'Requiere subsanación' && !isNoteSent ? note : undefined);
      if (onStatusChange) {
        onStatusChange(status);
      }
      
      if (status === 'Requiere subsanación') {
        setIsNoteSent(true);
      } else {
        setNote('');
      }
      
      toast.success('Estado del cliente actualizado correctamente');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al aplicar dictamen';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Cambiar Estado</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <select 
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setIsNoteSent(false);
            setError(null);
          }}
          className="w-full h-10 rounded-md border border-gray-300 px-3 text-sm focus:ring-2 focus:ring-primary outline-none"
        >
          {!['En proceso', 'Requiere subsanación', 'Aprobado', 'Rechazado'].includes(status) && (
            <option value={status} disabled hidden>{status}</option>
          )}
          <option value="En proceso">En proceso</option>
          <option value="Requiere subsanación">Requiere subsanación</option>
          <option value="Aprobado">Aprobado</option>
          <option value="Rechazado">Rechazado</option>
        </select>
        
        {status === 'Requiere subsanación' && !isNoteSent && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Justificación (Obligatoria)</label>
            <textarea 
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Explica qué documentos faltan o están incorrectos..."
              className="w-full h-24 border border-gray-300 rounded-md p-3 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        <p className="text-xs text-gray-500">
          Cambiar el estado enviará una notificación automática al cliente vía Email y WhatsApp.
        </p>

        <Button 
          onClick={handleSubmit} 
          disabled={isSubmitting || (status === 'Requiere subsanación' && !isNoteSent && !note.trim())}
          className="w-full"
        >
          {isSubmitting ? 'Aplicando...' : 'Aplicar Dictamen'}
        </Button>
      </CardContent>
    </Card>
  );
}