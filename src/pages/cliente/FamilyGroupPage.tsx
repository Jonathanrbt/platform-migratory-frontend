import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Users, Search, Trash2, ArrowRight, Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';
import { Badge } from '../../components/ui/Badge';
import { FamilyMemberCard } from '../../components/family/FamilyMemberCard';
import { AddMemberModal } from '../../components/family/AddMemberModal';
import { familyService, type UserSearchResponse, type CreateFamilyPayload } from '../../services/familyService';
import { useAuth } from '../../hooks/useAuth';

export const FamilyGroupPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // --- WIZARD STATE (Creation Mode) ---
  const [searchDoc, setSearchDoc] = useState('');
  const [foundUser, setFoundUser] = useState<UserSearchResponse | null>(null);
  const [members, setMembers] = useState<UserSearchResponse[]>([]);
  const [familyName, setFamilyName] = useState(`${user?.lastName || 'Familia'} Group`);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // --- DASHBOARD STATE (View Mode) ---
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [memberToAction, setMemberToAction] = useState<{ id: string, name: string, type: 'remove' | 'leave' } | null>(null);
  const [actionError, setActionError] = useState('');

  // --- QUERIES ---
  const { data: familyDetails, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['familyDetails'],
    queryFn: familyService.getFamilyDetails,
    retry: false
  });

  // --- MUTATIONS ---
  const createFamilyMutation = useMutation({
    mutationFn: (payload: CreateFamilyPayload) => familyService.createFamily(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['familyDetails'] });
      setShowConfirmModal(false);
      setActionError('');
    },
    onError: (error: unknown) => {
      const axiosError = error as { response?: { data?: { error?: { message?: string } } } };
      const msg = axiosError.response?.data?.error?.message || 'Error al crear el grupo familiar.';
      setActionError(msg);
      setShowConfirmModal(false);
    }
  });

  const removeMemberMutation = useMutation({
    mutationFn: (memberId: string) => familyService.removeMember(memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['familyDetails'] });
      setMemberToAction(null);
      setActionError('');
    },
    onError: (error: unknown) => {
      const axiosError = error as { response?: { data?: { error?: { message?: string } } } };
      const msg = axiosError.response?.data?.error?.message || 'Error al realizar la acción.';
      setActionError(msg);
      setMemberToAction(null);
    }
  });

  // --- WIZARD HANDLERS ---
  const handleSearch = async () => {
    if (!searchDoc) return;
    setIsSearching(true);
    setSearchError('');
    setFoundUser(null);

    try {
      const response = await familyService.searchUserByDocument(searchDoc);
      if (response) {
        if (members.some(m => m.id === response.id) || response.id === user?.id) {
          setSearchError('Este usuario ya ha sido añadido o eres tú mismo.');
        } else {
          setFoundUser(response);
        }
      }
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { error?: { message?: string } } } };
      const msg = axiosError.response?.data?.error?.message || 'No se encontró ningún usuario con ese documento o ya tiene familia.';
      setSearchError(msg);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddMemberToWizard = () => {
    if (foundUser) {
      setMembers([...members, foundUser]);
      setFoundUser(null);
      setSearchDoc('');
    }
  };

  const handleRemoveMemberFromWizard = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const handleCreateGroup = () => {
    setShowConfirmModal(true);
  };

  const confirmCreation = () => {
    if (!user?.id) return;
    
    createFamilyMutation.mutate({
      name: familyName,
      adminId: user.id,
      members: members.map(m => m.id)
    });
  };

  // --- DASHBOARD HANDLERS ---
  const handleMemberAdded = () => {
    queryClient.invalidateQueries({ queryKey: ['familyDetails'] });
  };

  const confirmAction = () => {
    if (memberToAction) {
      removeMemberMutation.mutate(memberToAction.id);
    }
  };

  // --- RENDER DECISION ---
  // If we have family details (and hasFamily is true), show Dashboard
  // If not, show Wizard
  
  if (isLoadingDetails) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const showDashboard = familyDetails?.hasFamily && familyDetails.family;
  const familyData = familyDetails?.family;

  if (showDashboard && familyData) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 p-4 md:p-8 animate-in fade-in">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="text-primary" size={32} />
              {familyData.familyName}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-gray-500">Gestión del núcleo familiar y estado de trámites.</p>
              <span className="text-gray-300">•</span>
              <p className="text-xs text-gray-400">Creado el {new Date(familyData.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          
          {familyData.isAdmin && (
            <Button onClick={() => setIsAddMemberOpen(true)} className="gap-2 shadow-md">
              <Plus size={18} />
              Añadir Miembro
            </Button>
          )}
        </div>

        {actionError && (
          <Alert variant="error" title="Error en la operación" onClose={() => setActionError('')}>
            {actionError}
          </Alert>
        )}

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {familyData.members.map((member) => (
            <div key={member.id} className="h-full">
              <FamilyMemberCard
                member={member}
                isCurrentUser={member.id === user?.id}
                canRemove={familyData.isAdmin && member.id !== user?.id}
                onRemove={(id) => setMemberToAction({ id, name: member.fullName, type: 'remove' })}
                onLeave={(id) => setMemberToAction({ id, name: member.fullName, type: 'leave' })}
              />
            </div>
          ))}
        </div>

        {/* Modals */}
        <AddMemberModal
          isOpen={isAddMemberOpen}
          onClose={() => setIsAddMemberOpen(false)}
          onMemberAdded={handleMemberAdded}
        />

        <Modal
          isOpen={!!memberToAction}
          onClose={() => setMemberToAction(null)}
          onConfirm={confirmAction}
          title={memberToAction?.type === 'remove' ? 'Eliminar Miembro' : 'Salir del Grupo'}
          description={
            memberToAction?.type === 'remove' 
              ? `¿Estás seguro de que deseas eliminar a ${memberToAction.name} del núcleo familiar? Perderá acceso a la carpeta compartida.`
              : `¿Estás seguro de que deseas abandonar el grupo familiar "${familyData.familyName}"?`
          }
          confirmText={removeMemberMutation.isPending ? 'Procesando...' : (memberToAction?.type === 'remove' ? 'Eliminar' : 'Salir')}
          cancelText="Cancelar"
          variant="danger"
          isConfirmDisabled={removeMemberMutation.isPending}
        />
      </div>
    );
  }

  // --- WIZARD VIEW ---
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Users className="text-primary" />
          Crear Grupo Familiar
        </h1>
        <p className="text-gray-500 mt-1">Busca y añade a los miembros de tu familia para gestionar sus trámites conjuntamente.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Search & Add */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Añadir Miembros</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input 
                  placeholder="Número de documento" 
                  value={searchDoc}
                  onChange={(e) => setSearchDoc(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1"
                />
                <Button onClick={handleSearch} disabled={isSearching || !searchDoc}>
                  {isSearching ? '...' : <Search size={18} />}
                </Button>
              </div>

              {searchError && (
                <Alert variant="error" title="Error">
                  {searchError}
                </Alert>
              )}

              {foundUser && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                  <div className="space-y-1">
                    <p className="font-semibold text-gray-900">{foundUser.fullName}</p>
                    <p className="text-sm text-gray-600">{foundUser.email}</p>
                    <Badge variant="outline" className="text-[10px] uppercase">
                      {foundUser.document?.type}: {foundUser.document?.number}
                    </Badge>
                  </div>
                  <Button size="sm" onClick={handleAddMemberToWizard}>
                    Añadir
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Alert variant="default" title="Nota Importante">
            Solo puedes añadir personas que ya estén registradas en la plataforma pero que aún no pertenezcan a ningún grupo familiar.
          </Alert>

          {actionError && (
            <Alert variant="error" title="Error al crear grupo">
              {actionError}
            </Alert>
          )}
        </div>

        {/* Right: Members List */}
        <div className="space-y-6">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Lista del Núcleo Familiar
                <Badge variant="secondary">{members.length + 1} Total</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-3">
                {/* Admin (Current User) */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                      YO
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user?.firstName} {user?.lastName} (Tú)</p>
                      <p className="text-xs text-gray-500">Administrador</p>
                    </div>
                  </div>
                  <Badge>Admin</Badge>
                </div>

                {/* Added Members */}
                {members.map((member, idx) => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 group hover:border-primary/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{member.fullName}</p>
                        <p className="text-xs text-gray-500">{member.document?.number}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRemoveMemberFromWizard(member.id)}
                      className="text-gray-400 hover:text-error transition-colors p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}

                {members.length === 0 && (
                  <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                    <Users className="mx-auto w-8 h-8 mb-2 opacity-50" />
                    <p className="text-sm">Busca y añade miembros</p>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button 
                className="w-full gap-2" 
                size="lg"
                onClick={handleCreateGroup}
                disabled={members.length === 0 || createFamilyMutation.isPending}
              >
                {createFamilyMutation.isPending ? 'Creando...' : 'Crear Grupo Familiar'}
                <ArrowRight size={18} />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirmar Creación de Grupo"
        description="Estás a punto de crear un nuevo grupo familiar. Esto habilitará la gestión conjunta de documentos."
        confirmText={createFamilyMutation.isPending ? "Procesando..." : "Sí, Crear Grupo"}
        cancelText="Cancelar"
        onConfirm={confirmCreation}
        variant="default"
      >
        <div className="space-y-4 py-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Nombre del Grupo</label>
            <Input 
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="Ej. Familia Pérez"
            />
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg text-sm space-y-2 max-h-40 overflow-y-auto">
            <p className="font-medium text-gray-700">Miembros a incluir ({members.length + 1}):</p>
            <ul className="list-disc list-inside text-gray-600 pl-2">
              <li>{user?.firstName} {user?.lastName} (Admin)</li>
              {members.map((m, i) => (
                <li key={i}>{m.fullName} ({m.document?.number})</li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
};
