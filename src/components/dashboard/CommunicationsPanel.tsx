import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { MessageSquare, CheckCircle2 } from 'lucide-react';
import { clientService } from '../../services/clientService';
import type { Note } from '../../types/client';

interface CommunicationsPanelProps {
  clientId: string;
}

export function CommunicationsPanel({ clientId }: CommunicationsPanelProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const fetchNotes = useCallback(async (showLoading = true) => {
    if (showLoading) setIsLoading(true);
    try {
      const response = await clientService.getNotes(clientId);
      let notesData: Note[] = [];
      if (Array.isArray(response)) {
        notesData = response;
      } else if (response && typeof response === 'object') {
        const resObj = response as Record<string, unknown>;
        if ('data' in resObj && Array.isArray(resObj.data)) {
          notesData = resObj.data as Note[];
        } else if ('notes' in resObj && Array.isArray(resObj.notes)) {
          notesData = resObj.notes as Note[];
        }
      }
      setNotes(notesData);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      if (showLoading) setIsLoading(false);
    }
  }, [clientId]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleSend = async () => {
    if (!newNote.trim()) return;

    setIsSending(true);
    try {
      const payload = { note: newNote.trim() };
      // El backend devuelve 201 con un mensaje de éxito, pero no devuelve el objeto de la nota.
      await clientService.createClientNote(clientId, payload);
      
      // Volvemos a obtener la lista de notas para reflejar el cambio con el ID y fecha asignados
      await fetchNotes(false);
      setNewNote('');
    } catch (error: unknown) {
      console.error("Error sending note:", error);
      const errorMessage = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Error al enviar la nota';
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="shrink-0 pt-6 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <MessageSquare size={20} className="text-primary" />
          Comunicaciones
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0 space-y-4 pb-6">
        <div className="flex-1 overflow-y-auto pr-2 flex flex-col-reverse gap-4 custom-scrollbar">
          {isLoading ? (
            <span className="text-muted text-sm">Cargando notas...</span>
          ) : notes.length === 0 ? (
            <span className="text-muted text-sm">No hay comunicaciones aún.</span>
          ) : (
            notes.map((note) => {
              const isResolved = note.status === 'Resolved';
              return (
                <div key={note.id || Math.random().toString()} className={`${isResolved ? 'bg-success/10' : 'bg-primary/10'} p-3 rounded-lg space-y-1 relative`}>
                  <div className="flex justify-between items-center">
                    <span className={`font-bold text-xs ${isResolved ? 'text-success' : 'text-primary'}`}>{note.lawyerName || 'Abogado Principal'}</span>
                    <span className="text-[10px] text-muted font-medium">
                      {note.date ? new Date(note.date).toLocaleString() : 'Fecha desconocida'}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{note.note}</p>
                  {isResolved && (
                    <div className="flex items-center gap-1 text-[10px] font-medium text-success mt-1">
                      <CheckCircle2 size={12} />
                      <span>Realizada por el cliente</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
        <div className="flex gap-2 shrink-0 pt-2 border-t border-border">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Redacta una nota al cliente..."
            className="flex-1 h-10 border border-border rounded-md px-3 text-sm bg-surface outline-none focus:ring-2 focus:ring-ring"
          />
          <Button size="sm" onClick={handleSend} disabled={isSending || !newNote.trim()}>
            {isSending ? '...' : 'Enviar'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
