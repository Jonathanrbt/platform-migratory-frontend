import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { FileText, Upload, Trash2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export type DocumentStatus = 'idle' | 'Analizando' | 'Error IA' | 'Correcto';

interface DocumentCardProps {
  title: string;
  description?: string;
  status?: DocumentStatus;
  errorMessage?: string;
  onUpload?: () => void;
  onDelete?: () => void;
  fileName?: string;
}

export const DocumentCard = ({ 
  title, 
  description, 
  status = 'idle', 
  errorMessage, 
  onUpload, 
  onDelete,
  fileName 
}: DocumentCardProps) => {
  return (
    <Card className="p-6 transition-all hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center shrink-0",
          status === 'Correcto' ? "bg-success/10 text-success" :
          status === 'Error IA' ? "bg-error/10 text-error" :
          "bg-primary/10 text-primary"
        )}>
          {status === 'Correcto' ? <CheckCircle2 size={24} /> : <FileText size={24} />}
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <h4 className="font-medium text-gray-900">{title}</h4>
            {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
          </div>

          {fileName && status === 'Correcto' && (
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-md">
              <FileText size={16} />
              <span className="truncate max-w-[200px]">{fileName}</span>
            </div>
          )}

          {status === 'Analizando' && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-primary animate-pulse">
                <RefreshCw size={14} className="animate-spin" />
                Analizando documento con IA...
              </div>
              <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/3 animate-[shimmer_1s_infinite]" />
              </div>
            </div>
          )}

          {status === 'Error IA' && errorMessage && (
            <Alert variant="error" className="py-2 px-3 text-sm">
              {errorMessage}
            </Alert>
          )}

          {status === 'Correcto' && (
             <Alert variant="success" className="py-2 px-3 text-sm">
              Documento validado correctamente.
            </Alert>
          )}

          <div className="flex gap-2 pt-1">
            {status === 'idle' || status === 'Error IA' ? (
              <Button size="sm" onClick={onUpload} className="w-full sm:w-auto">
                <Upload size={16} className="mr-2" />
                Subir PDF
              </Button>
            ) : (
              <>
                <Button size="sm" variant="secondary" onClick={onUpload}>
                  <RefreshCw size={16} className="mr-2" />
                  Reemplazar
                </Button>
                {status === 'Correcto' && (
                  <Button size="sm" variant="danger" onClick={onDelete} className="bg-red-50 text-red-600 hover:bg-red-100 border-red-100">
                    <Trash2 size={16} />
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
