import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { Badge } from '../ui/Badge';
import { familyService, type UserSearchResponse } from '../../services/familyService';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMemberAdded: () => void;
}

export const AddMemberModal = ({ isOpen, onClose, onMemberAdded }: AddMemberModalProps) => {
  const [searchDoc, setSearchDoc] = useState('');
  const [foundUser, setFoundUser] = useState<UserSearchResponse | null>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleSearch = async () => {
    if (!searchDoc.trim()) return;
    
    setIsSearching(true);
    setError('');
    setFoundUser(null);

    try {
      const result = await familyService.searchUserByDocument(searchDoc);
      setFoundUser(result);
    } catch (err: unknown) {
      console.error(err);
      const axiosError = err as { response?: { data?: { error?: { message?: string } } } };
      setError(axiosError.response?.data?.error?.message || 'Usuario no encontrado o ya tiene familia.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleAdd = async () => {
    if (!foundUser) return;

    setIsAdding(true);
    try {
      await familyService.addMember(foundUser.document.number);
      onMemberAdded();
      handleClose();
    } catch (err: unknown) {
      console.error(err);
      const axiosError = err as { response?: { data?: { error?: { message?: string } } } };
      setError(axiosError.response?.data?.error?.message || 'Error al añadir miembro.');
    } finally {
      setIsAdding(false);
    }
  };

  const handleClose = () => {
    setSearchDoc('');
    setFoundUser(null);
    setError('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      onConfirm={handleAdd}
      title="Añadir Nuevo Miembro"
      description="Busca a un usuario por su documento de identidad para invitarlo al grupo."
      confirmText={isAdding ? 'Añadiendo...' : 'Añadir al Grupo'}
      cancelText="Cancelar"
      isConfirmDisabled={!foundUser || isAdding}
    >
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input 
            placeholder="DNI / NIE / Pasaporte" 
            value={searchDoc}
            onChange={(e) => setSearchDoc(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1"
          />
          <Button 
            onClick={handleSearch} 
            disabled={isSearching || !searchDoc.trim()}
            variant="secondary"
          >
            {isSearching ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
          </Button>
        </div>

        {error && (
          <Alert variant="error" title="Error">
            {error}
          </Alert>
        )}

        {foundUser && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-foreground">{foundUser.fullName}</p>
                <p className="text-sm text-muted">{foundUser.email}</p>
              </div>
              <Badge variant="outline" className="text-[10px] uppercase bg-surface">
                {foundUser.document.type}: {foundUser.document.number}
              </Badge>
            </div>
            <p className="text-xs text-primary mt-2 font-medium">
              ✓ Usuario verificado y disponible
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};
