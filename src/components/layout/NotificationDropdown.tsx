import { useState, useRef, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { useLawyerDashboard } from '../../hooks/useLawyerDashboard';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data, isLoading } = useLawyerDashboard();
  const navigate = useNavigate();

  const alerts = data?.alerts || [];
  const unreadCount = alerts.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAlertClick = (clientId: string) => {
    setIsOpen(false);
    navigate(`/abogado/expedientes/${clientId}`);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="ghost"
        size="sm"
        className="relative text-muted"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface" />
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-surface rounded-lg shadow-lg border border-border z-50 overflow-hidden">
          <div className="p-3 border-b border-border bg-background flex justify-between items-center">
            <h3 className="font-semibold text-sm text-foreground">Notificaciones</h3>
            {unreadCount > 0 && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                {unreadCount} nuevas
              </span>
            )}
          </div>

          <div className="max-h-[300px] overflow-y-auto">
            {isLoading ? (
              <div className="p-4 text-center text-sm text-muted">Cargando...</div>
            ) : alerts.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted flex flex-col items-center gap-2">
                <Bell size={24} className="text-muted" />
                <p>No tienes notificaciones nuevas</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {alerts.map((alert, index) => (
                  <button
                    key={`${alert.clientId}-${index}`}
                    onClick={() => handleAlertClick(alert.clientId)}
                    className="w-full text-left p-4 hover:bg-background transition-colors flex flex-col gap-1"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-medium text-sm text-foreground">{alert.name}</span>
                      <span className="text-xs text-muted">
                        {new Date(alert.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted line-clamp-2">{alert.message}</p>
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