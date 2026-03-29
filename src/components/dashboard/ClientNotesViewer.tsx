import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';
import { useAuth } from '../../hooks/useAuth';
import { useClientNotes, useUpdateClientNoteStatus } from '../../hooks/useClientNotes';
import { MessageSquare, CheckCircle2, Clock } from 'lucide-react';
import type { Note } from '../../types/client';

export const ClientNotesViewer = () => {
  const { user } = useAuth();
  const clientId = user?.clientId || user?.id;
  const { data: notes, isLoading } = useClientNotes(clientId);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateClientNoteStatus();

  const [activeTab, setActiveTab] = useState('pendientes');
  const [updatingNoteId, setUpdatingNoteId] = useState<string | null>(null);

  if (!clientId) return null;

  const pendingNotes = notes?.filter(n => n.status === 'Pending') || [];
  const resolvedNotes = notes?.filter(n => n.status === 'Resolved') || [];

  const handleStatusChange = (noteId: string, newStatus: 'Pending' | 'Resolved') => {
    setUpdatingNoteId(noteId);
    updateStatus(
      { clientId, noteId, status: newStatus },
      { onSettled: () => setUpdatingNoteId(null) }
    );
  };

  const renderNoteList = (noteList: Note[], isResolvedTab: boolean) => {
    if (isLoading) {
      return <div className="text-sm text-gray-500 p-4">Cargando observaciones...</div>;
    }

    if (noteList.length === 0) {
      return (
        <div className="text-sm text-gray-500 italic p-4 text-center">
          No hay observaciones {isResolvedTab ? 'resueltas' : 'pendientes'}.
        </div>
      );
    }

    return (
      <div className="space-y-4 max-h-96 overflow-y-auto p-1 pr-2">
        {noteList.map((note) => (
          <div key={note.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-gray-900">
                  {note.category}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(note.date).toLocaleString()}
                </span>
              </div>
              <Badge variant={note.priority === 'High' ? 'destructive' : note.priority === 'Medium' ? 'warning' : 'default'}>
                {note.priority}
              </Badge>
            </div>

            <p className="text-sm text-gray-700 whitespace-pre-wrap">{note.note}</p>

            {note.lawyerName && (
              <div className="text-xs text-gray-500 text-right mt-1">
                Por: {note.lawyerName}
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-gray-100 mt-1">
              {isResolvedTab ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange(note.id, 'Pending')}
                  disabled={isUpdating && updatingNoteId === note.id}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Marcar como pendiente
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-success hover:bg-success/90 border-success text-white"
                  onClick={() => handleStatusChange(note.id, 'Resolved')}
                  disabled={isUpdating && updatingNoteId === note.id}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Marcar como resuelto
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const tabs = [
    {
      id: 'pendientes',
      label: (
        <div className="flex items-center gap-2">
          Pendientes
          {pendingNotes.length > 0 && (
            <span className="bg-error text-white text-[10px] px-2 py-0.5 rounded-full">
              {pendingNotes.length}
            </span>
          )}
        </div>
      ),
    },
    { id: 'resueltas', label: 'Resueltas' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Observaciones del Abogado
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
          className="w-full mb-4"
        />

        {activeTab === 'pendientes' && renderNoteList(pendingNotes, false)}
        {activeTab === 'resueltas' && renderNoteList(resolvedNotes, true)}
      </CardContent>
    </Card>
  );
};
