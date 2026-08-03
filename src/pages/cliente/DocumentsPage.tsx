import { useState } from 'react';
import { Alert } from '../../components/ui/Alert';
import { DocumentCard } from '../../components/documents/DocumentCard';
import { useDocumentStatus } from '../../hooks/useDocuments';
import { useClientProfile } from '../../hooks/useClients';

export const DocumentsPage = () => {
  const { data: statuses, isLoading: isDocsLoading, isError } = useDocumentStatus();
  const { data: client, isLoading: isClientLoading } = useClientProfile();
  const [globalDeleteError, setGlobalDeleteError] = useState<string>('');

  const isLoading = isDocsLoading || isClientLoading;

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div>
          <div className="h-8 bg-border/60 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-border/60 rounded w-2/4"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5].map((i) => (
             <div key={i} className="h-48 bg-background rounded-xl border border-border"></div>
          ))}
        </div>
      </div>
    );
  }

  const canUpload = !!client;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Mis Documentos</h1>
        <p className="text-muted mt-2">Sube y gestiona los documentos necesarios para tu trámite. Cada archivo es evaluado automáticamente por nuestro sistema.</p>
      </div>

      {globalDeleteError && (
        <Alert variant="error" className="mb-6">
          {globalDeleteError}
        </Alert>
      )}

      {isError && (
        <div className="bg-error/10 text-error p-4 rounded-md mb-6 border border-error/20">
          No se pudieron cargar los estados de los documentos. Por favor, recarga la página.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DocumentCard 
          title="Pasaporte Completo" 
          description="Copia de todas las hojas, incluso las en blanco."
          documentType="PASAPORTE"
          initialStatus={statuses?.PASAPORTE}
          onDeleteError={setGlobalDeleteError}
          canUpload={canUpload}
        />
        
        <DocumentCard 
          title="Antecedentes Penales" 
          description="Del país de origen (últimos 5 años), debidamente apostillado. Para hijos menores subir el Certificado de Nacimiento Apostillado."
          documentType="ANTECEDENTES_PENALES"
          initialStatus={statuses?.ANTECEDENTES_PENALES}
          onDeleteError={setGlobalDeleteError}
          canUpload={canUpload}
        />

        <DocumentCard 
          title="Padrón Municipal" 
          description="Certificado de empadronamiento histórico emitido recientemente."
          documentType="CERTIFICADO_EMPADRONAMIENTO"
          initialStatus={statuses?.CERTIFICADO_EMPADRONAMIENTO}
          onDeleteError={setGlobalDeleteError}
          canUpload={canUpload}
        />

        <DocumentCard 
          title="Prueba de Residencia" 
          description="Cualquier documento que pruebe tu estancia en España antes de la fecha límite."
          documentType="PRUEBA_RESIDENCIA"
          initialStatus={statuses?.PRUEBA_RESIDENCIA}
          onDeleteError={setGlobalDeleteError}
          canUpload={canUpload}
        />

        <DocumentCard 
          title="Otros Documentos" 
          description="Contratos de trabajo, ofertas laborales u otros documentos relevantes (Opcional)."
          documentType="OTROS"
          initialStatus={statuses?.OTROS}
          onDeleteError={setGlobalDeleteError}
          canUpload={canUpload}
        />
      </div>
    </div>
  );
};
