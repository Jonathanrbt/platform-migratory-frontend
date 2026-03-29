import { useState, useRef, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useClientNotes } from '../../hooks/useClientNotes';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export const ClientNotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Asumimos que user.clientId o user.id tiene el ID del cliente
  const clientId = user?.clientId || user?.id;
  const { data: notes, isLoading } = useClientNotes(clientId);
  const navigate = useNavigate();

  const pendingNotes = notes?.filter(n => n.status === 'Pending') || [];
  const unreadCount = pendingNotes.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNoteClick = (noteId: string) => {
    setIsOpen(false);
    navigate(`/cliente/dashboard?note=${noteId}`);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="ghost"
        size="sm"
        className="relative text-gray-500"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-white" />
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-100 z-50 overflow-hidden">
          <div className="p-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-semibold text-sm text-gray-900">Notificaciones</h3>
            {unreadCount > 0 && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                {unreadCount} nuevas
              </span>
            )}
          </div>

          <div className="max-h-[300px] overflow-y-auto">
            {isLoading ? (
              <div className="p-4 text-center text-sm text-gray-500">Cargando...</div>
            ) : pendingNotes.length === 0 ? (
              <div className="p-8 text-center text-sm text-gray-500 flex flex-col items-center gap-2">
                <Bell size={24} className="text-gray-300" />
                <p>No tienes observaciones nuevas</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {pendingNotes.map((note) => (
                  <button
                    key={note.id}
                    onClick={() => handleNoteClick(note.id)}
                    className="w-full text-left p-4 hover:bg-gray-50 transition-colors flex flex-col gap-1"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-medium text-sm text-gray-900">
                        {note.lawyerName ? `Abogado: ${note.lawyerName}` : 'Observación'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{note.note}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
