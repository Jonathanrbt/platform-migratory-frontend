import { useNavigate} from 'react-router-dom';
import { useClientProfile, useClientProgress } from '../../hooks/useClients';
import { Button } from '../ui/Button';

export const ClientProgressBanner = () => {
  const navigate = useNavigate();
  const { data: client, isLoading: isClientLoading } = useClientProfile();
  const { data: progress, isLoading: isProgressLoading } = useClientProgress(client?.id);

  if (isClientLoading || isProgressLoading) return null;
  if (!client || client.status !== 'Registro incompleto') return null;

  // docsProgress es sobre 50, indica la mitad del progreso total.
  const docsCompleted = progress?.docsProgress === 50;
  
  if (!docsCompleted) return null;

  return (
    <div className="bg-primary/5 border-b border-primary/10 px-4 lg:px-8 py-3 flex items-center justify-between sm:flex-row flex-col gap-3 sm:gap-0 sticky top-0 z-40 backdrop-blur-sm">
      <div className="text-sm font-medium text-primary">
        ¡Excelente! Has subido todos tus documentos.
      </div>
      <Button 
        size="sm" 
        onClick={() => navigate('/cliente/dashboard')}
        className="shrink-0 w-full sm:w-auto shadow-sm"
      >
        Seguir con el proceso
      </Button>
    </div>
  );
};