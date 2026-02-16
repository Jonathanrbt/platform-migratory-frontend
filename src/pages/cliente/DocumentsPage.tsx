import { DocumentCard } from '../../components/documents/DocumentCard';
import { Button } from '../../components/ui/Button';

export const DocumentsPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mis Documentos</h1>
        <p className="text-gray-500">Sube y gestiona los documentos necesarios para tu trámite.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DocumentCard 
          title="Pasaporte" 
          description="Copia de todas las hojas, incluso en blanco."
          status="Correcto"
          fileName="pasaporte_juan_perez.pdf"
        />
        
        <DocumentCard 
          title="Certificado de Nacimiento" 
          description="Apostillado y traducido si es necesario."
          status="Analizando"
        />
        
        <DocumentCard 
          title="Antecedentes Penales" 
          description="Del país de origen (últimos 5 años)."
          status="Error IA"
          errorMessage="El documento no es legible o falta la apostilla."
        />

        <DocumentCard 
          title="Padrón Municipal" 
          description="Certificado de empadronamiento histórico."
        />

        <DocumentCard 
          title="Contrato de Trabajo" 
          description="Opcional: Si dispones de oferta laboral."
        />
      </div>

      <div className="flex justify-end pt-8 border-t border-gray-100">
        <Button size="lg" disabled>Enviar para revisión</Button>
      </div>
    </div>
  );
};
