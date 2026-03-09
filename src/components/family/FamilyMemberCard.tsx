import { Trash2, LogOut, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardContent, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import type { FamilyMemberStatus } from '../../services/familyService';

interface FamilyMemberCardProps {
  member: FamilyMemberStatus;
  isCurrentUser: boolean;
  canRemove: boolean; // True if current user is Admin AND target is not self
  onRemove: (id: string) => void;
  onLeave: (id: string) => void;
}

export const FamilyMemberCard = ({ member, isCurrentUser, canRemove, onRemove, onLeave }: FamilyMemberCardProps) => {
  const getStatusBadge = (isDone: boolean, label: string) => {
    return (
      <Badge 
        variant={isDone ? 'success' : 'warning'} 
        className="flex items-center gap-1 w-full justify-center py-1"
      >
        {isDone ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
        {label}: {isDone ? 'Completado' : 'Pendiente'}
      </Badge>
    );
  };

  const getDocumentProgressBadge = (status: FamilyMemberStatus['status']) => {
    const { documentsUploaded, documentProgress } = status;
    
    if (!documentProgress) {
      return (
        <Badge 
          variant={documentsUploaded ? 'success' : 'secondary'} 
          className={`flex items-center gap-1 w-full justify-center py-1 ${!documentsUploaded ? 'text-gray-600' : ''}`}
        >
          {documentsUploaded ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
          Documentos: {documentsUploaded ? 'Completos' : 'Incompleto'}
        </Badge>
      );
    }

    const { uploadedCount, totalRequired } = documentProgress;

    if (uploadedCount === 0) {
      return (
        <Badge 
          variant="secondary" 
          className="flex items-center gap-1 w-full justify-center py-1 text-gray-600"
        >
          <AlertCircle size={12} />
          Documentos: Incompleto
        </Badge>
      );
    }

    if (uploadedCount > 0 && uploadedCount < totalRequired) {
      return (
        <Badge 
          variant="warning" 
          className="flex items-center gap-1 w-full justify-center py-1"
        >
          <AlertCircle size={12} />
          En progreso: {uploadedCount}/{totalRequired}
        </Badge>
      );
    }

    return (
      <Badge 
        variant="success" 
        className="flex items-center gap-1 w-full justify-center py-1"
      >
        <CheckCircle size={12} />
        Documentos completos
      </Badge>
    );
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-200">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
            isCurrentUser ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
          }`}>
            {member.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900 leading-none">
              {member.fullName} {isCurrentUser && <span className="text-gray-400 font-normal text-xs">(Tú)</span>}
            </p>
            <p className="text-xs text-gray-500 mt-1">{member.documentNumber}</p>
          </div>
        </div>
        
        {member.role === 'ADMIN' && (
          <Badge variant="default" className="text-[10px] h-5">ADMIN</Badge>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 space-y-3 pt-4">
        <div className="space-y-2">
          {getStatusBadge(member.status.formRegistered, 'Formulario')}
          {getDocumentProgressBadge(member.status)}
        </div>
        
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-400 mb-1">Estado Legal</p>
          <p className="text-sm font-medium text-gray-700">
            {member.status.clientStatus || 'No iniciado'}
          </p>
        </div>
      </CardContent>

      <CardFooter className="pt-2">
        {canRemove && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full text-error hover:bg-error/10 hover:text-error gap-2"
            onClick={() => onRemove(member.id)}
          >
            <Trash2 size={14} />
            Eliminar Miembro
          </Button>
        )}

        {isCurrentUser && member.role !== 'ADMIN' && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full text-gray-500 hover:text-error hover:bg-error/10 gap-2"
            onClick={() => onLeave(member.id)}
          >
            <LogOut size={14} />
            Salir del Grupo
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
