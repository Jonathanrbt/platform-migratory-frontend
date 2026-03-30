import { useState, useRef } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { Modal } from '../ui/Modal';
import { FileText, Upload, Trash2, RefreshCw, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useUploadDocument, useUpdateDocument, useDeleteDocument } from '../../hooks/useDocuments';
import type { DocumentType, DocumentValidationStatus } from '../../services/documentService';

export type DocumentStatus = 'idle' | 'Analizando' | 'Error IA' | 'Correcto' | 'En Revisión Manual';

interface DocumentCardProps {
  title: string;
  description?: string;
  documentType: DocumentType;
  initialStatus?: DocumentValidationStatus;
  onDeleteError?: (error: string) => void;
  confidence?: number;
  issues?: string[];
  readOnly?: boolean;
  canUpload?: boolean;
}

export const DocumentCard = ({ 
  title, 
  description,
  documentType,
  initialStatus = 'MISSING',
  onDeleteError,
  confidence,
  readOnly = false,
  canUpload = true
}: DocumentCardProps) => {
  const mapInitialStatus = (status: DocumentValidationStatus): DocumentStatus => {
    switch (status) {
      case 'VERIFIED': return 'Correcto';
      case 'MANUAL_REVIEW': return 'En Revisión Manual';
      case 'REJECTED': return 'Error IA';
      case 'MISSING':
      default: return 'idle';
    }
  };

  const [status, setStatus] = useState<DocumentStatus>(mapInitialStatus(initialStatus));
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isReplaceModalOpen, setIsReplaceModalOpen] = useState(false);
  const [fileToReplace, setFileToReplace] = useState<File | null>(null);
  const [prevInitialStatus, setPrevInitialStatus] = useState(initialStatus);
  const [isErrorExpanded, setIsErrorExpanded] = useState(false);

  if (initialStatus !== prevInitialStatus) {
    setPrevInitialStatus(initialStatus);
    setStatus(mapInitialStatus(initialStatus));
    if (initialStatus !== 'REJECTED') {
      setErrorMessage('');
    } else if (initialStatus === 'REJECTED' && !errorMessage) {
      setErrorMessage('El documento fue rechazado. Por favor, sube uno nuevo.');
    }
  }

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: uploadDocument, isPending } = useUploadDocument({
    onSuccess: () => {
      setStatus('Correcto');
      setErrorMessage('');
    },
    onPartialSuccess: (msg) => {
      setStatus('En Revisión Manual');
      setErrorMessage(msg);
    },
    onError: (msg) => {
      setStatus('Error IA');
      setErrorMessage(msg);
      setFileName(''); // Clear filename on error
    }
  });

  const { mutate: deleteDocument, isPending: isDeleting } = useDeleteDocument({
    onSuccess: () => {
      setStatus('idle');
      setFileName('');
      setErrorMessage('');
      setIsDeleteModalOpen(false);
      if (onDeleteError) onDeleteError('');
    },
    onError: (msg) => {
      setIsDeleteModalOpen(false);
      if (onDeleteError) onDeleteError(msg);
    }
  });

  const { mutate: updateDocument, isPending: isUpdating } = useUpdateDocument({
    onSuccess: () => {
      setStatus('Correcto');
      setErrorMessage('');
      setIsReplaceModalOpen(false);
      setFileToReplace(null);
    },
    onPartialSuccess: (msg) => {
      setStatus('En Revisión Manual');
      setErrorMessage(msg);
      setIsReplaceModalOpen(false);
      setFileToReplace(null);
    },
    onError: (msg) => {
      setStatus('Error IA');
      setErrorMessage(msg);
      setFileName('');
      setIsReplaceModalOpen(false);
      setFileToReplace(null);
    }
  });

  const isUploadingOrUpdating = isPending || isUpdating;
  const currentStatus = isUploadingOrUpdating ? 'Analizando' : status;

  const handleFileClick = () => {
    if (!canUpload) {
      setStatus('Error IA');
      setErrorMessage('Debes completar el formulario primero, antes de subir cualquier documento.');
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setStatus('Error IA');
      setErrorMessage('Por favor, sube un archivo en formato PDF.');
      return;
    }

    if (currentStatus !== 'idle' && currentStatus !== 'Error IA') {
      setFileToReplace(file);
      setIsReplaceModalOpen(true);
    } else {
      setFileName(file.name);
      setStatus('Analizando');
      uploadDocument({ file, documentType });
    }
    
    // Reset input so the same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReplaceConfirm = () => {
    if (!fileToReplace) return;
    setFileName(fileToReplace.name);
    setStatus('Analizando');
    updateDocument({ file: fileToReplace, documentType });
  };

  const handleDeleteConfirm = () => {
    deleteDocument(documentType);
  };

  return (
    <>
      <Card className="p-6 transition-all hover:shadow-md">
        <div className="flex items-start gap-4">
          <div className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center shrink-0",
            currentStatus === 'Correcto' ? "bg-success/10 text-success" :
            currentStatus === 'Error IA' ? "bg-error/10 text-error" :
            currentStatus === 'En Revisión Manual' ? "bg-warning/10 text-warning" :
            "bg-primary/10 text-primary"
          )}>
            {currentStatus === 'Correcto' ? <CheckCircle2 size={24} /> : 
             currentStatus === 'En Revisión Manual' ? <Clock size={24} /> : 
             <FileText size={24} />}
          </div>

          <div className="flex-1 min-w-0 space-y-3">
            <div>
              <h4 className="font-medium text-gray-900">{title}</h4>
              {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
            </div>

            {currentStatus === 'idle' && (
              <p className="text-xs text-gray-400 font-medium">Formato obligatorio: PDF (Max. 4MB)</p>
            )}

            {fileName && currentStatus === 'Correcto' && (
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-md border border-gray-100">
                <FileText size={16} className="text-gray-400" />
                <span className="truncate max-w-[200px] font-medium">{fileName}</span>
              </div>
            )}

            {currentStatus === 'Analizando' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-primary font-medium animate-pulse">
                  <RefreshCw size={14} className="animate-spin" />
                  Analizando documento con IA...
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3 animate-[shimmer_1s_infinite]" />
                </div>
                <p className="text-xs text-gray-500">Evaluando legibilidad, formato y validez legal.</p>
              </div>
            )}

            {currentStatus === 'Error IA' && errorMessage && (
              <Alert variant="error" className="py-2 px-3 text-sm w-full">
                <div className="flex flex-col w-full min-w-0">
                  <div className={cn("w-full transition-all duration-200", !isErrorExpanded && errorMessage.length > 100 ? "line-clamp-2" : "")}>
                    <p className="whitespace-pre-wrap break-words" style={{ wordBreak: 'break-word' }}>{errorMessage}</p>
                  </div>
                  {errorMessage.length > 100 && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setIsErrorExpanded(!isErrorExpanded);
                      }}
                      className="text-xs mt-1 font-medium underline hover:text-red-800 text-red-600 self-end shrink-0"
                    >
                      {isErrorExpanded ? 'Ver menos' : 'Leer más'}
                    </button>
                  )}
                </div>
              </Alert>
            )}

            {currentStatus === 'Correcto' && (
               <Alert variant="success" className="py-2 px-3 text-sm">
                Documento validado correctamente por el sistema.
              </Alert>
            )}

            {currentStatus === 'En Revisión Manual' && (
               <Alert variant="warning" className="py-2 px-3 text-sm w-full">
                <div className="flex flex-col w-full min-w-0">
                  <div className={cn("w-full transition-all duration-200", !isErrorExpanded && (errorMessage?.length || 0) > 100 ? "line-clamp-2" : "")}>
                    <p className="whitespace-pre-wrap break-words" style={{ wordBreak: 'break-word' }}>{errorMessage || 'Documento en revisión manual por un administrador.'}</p>
                  </div>
                  {(errorMessage?.length || 0) > 100 && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setIsErrorExpanded(!isErrorExpanded);
                      }}
                      className="text-xs mt-1 font-medium underline hover:text-yellow-800 text-yellow-700 self-end shrink-0"
                    >
                      {isErrorExpanded ? 'Ver menos' : 'Leer más'}
                    </button>
                  )}
                </div>
              </Alert>
            )}

            {confidence !== undefined && (
              <div className="space-y-1 mt-2">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Confianza IA</span>
                  <span>{Math.round(confidence * 100)}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      confidence > 0.8 ? "bg-success" :
                      confidence > 0.5 ? "bg-warning" : "bg-error"
                    )}
                    style={{ width: `${Math.round(confidence * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Removed issues badge */}

            {/* Hidden File Input */}
            {!readOnly && (
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
            )}

            {!readOnly && (
              <div className="flex gap-2 pt-1">
                {(currentStatus === 'idle' || currentStatus === 'Error IA') ? (
                  <Button size="sm" onClick={handleFileClick} className="w-full sm:w-auto" disabled={isPending}>
                    <Upload size={16} className="mr-2" />
                    {currentStatus === 'Error IA' ? 'Subir de nuevo' : 'Subir PDF'}
                  </Button>
                ) : currentStatus !== 'Analizando' ? (
                  <>
                    <Button size="sm" variant="secondary" onClick={handleFileClick}>
                      <RefreshCw size={16} className="mr-2" />
                      Reemplazar
                    </Button>
                    {currentStatus === 'Correcto' && (
                      <Button 
                        size="sm" 
                        variant="danger" 
                        onClick={() => setIsDeleteModalOpen(true)} 
                        className="bg-red-50 text-red-600 hover:bg-red-100 border-red-100"
                      >
                        <Trash2 size={16} />
                      </Button>
                    )}
                  </>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </Card>

      <Modal
        isOpen={isReplaceModalOpen}
        onClose={() => {
          setIsReplaceModalOpen(false);
          setFileToReplace(null);
        }}
        onConfirm={handleReplaceConfirm}
        title="Reemplazar documento"
        description={`Estás a punto de reemplazar el documento actual por "${fileToReplace?.name}". El documento anterior será eliminado. ¿Deseas continuar?`}
        confirmText="Reemplazar"
      />

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Eliminar documento"
        description={`¿Estás seguro de que deseas eliminar el documento "${title}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  );
};
