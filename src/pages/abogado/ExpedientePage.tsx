import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { DocumentCard } from '../../components/documents/DocumentCard';
import { DocumentViewer } from '../../components/documents/DocumentViewer';
import { ReviewPanel } from '../../components/dashboard/ReviewPanel';
import { CommunicationsPanel } from '../../components/dashboard/CommunicationsPanel';
import { clientService } from '../../services/clientService';
import { lawyerService } from '../../services/lawyerService';
import type { Client } from '../../types/client';
import type { FamilyMember, DocumentSummary } from '../../types/lawyer';
import type { DocumentType, DocumentValidationStatus } from '../../services/documentService';
import { StepPersonalData } from '../../components/wizard/StepPersonalData';
import { StepSituation } from '../../components/wizard/StepSituation';
import { StepBackground } from '../../components/wizard/StepBackground';
import { getObjectDiff } from '../../utils/objectDiff';
import { useActiveExpediente } from '../../hooks/useActiveExpediente';

export const ExpedientePage = () => {
  const { id } = useParams<{ id: string }>();
  const [client, setClient] = useState<Client | null>(null);
  const [family, setFamily] = useState<FamilyMember[]>([]);
  const [documents, setDocuments] = useState<DocumentSummary[]>([]);
  const [isLoadingDocs, setIsLoadingDocs] = useState(false);
  const [activeTab, setActiveTab] = useState('perfil');
  const [isLoading, setIsLoading] = useState(true);
  const [isEditingForm, setIsEditingForm] = useState(false);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const { setActiveExpedienteId } = useActiveExpediente();

  useEffect(() => {
    if (!id) return;
    
    // Set active expediente
    setActiveExpedienteId(id);
    
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const clientData = await clientService.getClientById(id);
        setClient(clientData);
        // Fetch family proactively
        const familyData = await lawyerService.getFamilyMembers(id);
        if (familyData?.data?.members) {
          setFamily(familyData.data.members);
        }
      } catch (error) {
        console.error('Error fetching client data', error);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchDocuments = async () => {
      setIsLoadingDocs(true);
      try {
        const docsData = await lawyerService.getClientDocuments(id);
        if (docsData?.data?.documents) {
          setDocuments(docsData.data.documents);
        }
      } catch (error) {
        console.error('Error fetching documents', error);
      } finally {
        setIsLoadingDocs(false);
      }
    };

    fetchData();
    fetchDocuments();
  }, [id, setActiveExpedienteId]);

  const handleUpdateProfile = async (sectionData: Record<string, unknown>) => {
    if (!client || !id) return;
    const diffResult = getObjectDiff(client, sectionData);
    if (Object.keys(diffResult.payload).length === 0) {
      alert("No hay cambios para guardar.");
      return;
    }
    if (window.confirm("¿Seguro que deseas editar este perfil?")) {
      try {
        const updated = await clientService.updateClient(id, diffResult.payload);
        setClient({ ...client, ...updated });
        alert("Perfil actualizado");
        setIsEditingForm(false);
      } catch (error) {
        alert(error instanceof Error ? error.message : "Error al actualizar");
      }
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500">Cargando expediente...</div>;
  }

  if (!client) {
    return <div className="p-8 text-center text-red-500">No se encontró el cliente.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">
              {client.firstName} {client.lastName}
            </h1>
            <Badge variant="info">ID: {client.id.substring(0, 8).toUpperCase()}</Badge>
          </div>
          <p className="text-gray-500">Expediente completo del cliente.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Columna Izquierda: Pestañas */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: 'perfil', label: 'Perfil y Formulario' },
              { id: 'documentos', label: 'Documentos PDF' },
              { id: 'familia', label: 'Grupo Familiar' },
            ]}
          />

          <div className="pt-4">
            {activeTab === 'perfil' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Información del Cliente</h2>
                  <Button variant="outline" onClick={() => setIsEditingForm(!isEditingForm)}>
                    {isEditingForm ? 'Cancelar Edición' : 'Editar Formulario'}
                  </Button>
                </div>

                {!isEditingForm ? (
                  <Card>
                    <CardContent className="space-y-4 text-sm mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-gray-500 block">Nacionalidad</span>
                          <span className="font-medium">{client.nacionalidad || '-'}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Teléfono</span>
                          <span className="font-medium">{client.phone || '-'}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Email</span>
                          <span className="font-medium">{client.email || '-'}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Dirección</span>
                          <span className="font-medium">{client.direccion || '-'}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Estado Civil</span>
                          <span className="font-medium">{client.estadoCivil || '-'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-8">
                    <Card>
                      <CardHeader><CardTitle>Datos Personales</CardTitle></CardHeader>
                      <CardContent>
                        <StepPersonalData 
                          defaultValues={client} 
                          onSubmit={handleUpdateProfile} 
                        />
                        <Button type="submit" form="step-personal-data" className="mt-4">Guardar Datos Personales</Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader><CardTitle>Situación en España</CardTitle></CardHeader>
                      <CardContent>
                        <StepSituation 
                          defaultValues={client} 
                          onSubmit={handleUpdateProfile} 
                        />
                        <Button type="submit" form="step-situation" className="mt-4">Guardar Situación</Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader><CardTitle>Antecedentes Penales</CardTitle></CardHeader>
                      <CardContent>
                        <StepBackground 
                          defaultValues={client} 
                          onSubmit={handleUpdateProfile} 
                        />
                        <Button type="submit" form="step-background" className="mt-4">Guardar Antecedentes</Button>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'documentos' && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {isLoadingDocs ? (
                    <p className="text-gray-500">Cargando documentos...</p>
                  ) : documents.length === 0 ? (
                    <p className="text-gray-500">No hay documentos subidos.</p>
                  ) : (
                    documents.map((doc) => (
                      <div key={doc.id} onClick={() => setSelectedDocumentId(doc.id)} className="cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all rounded-lg">
                        <DocumentCard
                          title={doc.type}
                          documentType={doc.type as DocumentType}
                          initialStatus={doc.status as DocumentValidationStatus}
                          confidence={doc.confidence}
                          issues={doc.issues}
                          readOnly
                        />
                      </div>
                    ))
                  )}
                </div>

                {selectedDocumentId && (() => {
                  const selectedDoc = documents.find(d => d.id === selectedDocumentId);
                  return (
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold mb-4">Visor PDF</h3>
                      <DocumentViewer 
                        documentId={selectedDocumentId} 
                        confidence={selectedDoc?.confidence}
                        issues={selectedDoc?.issues}
                      />
                    </div>
                  );
                })()}
              </div>
            )}

            {activeTab === 'familia' && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Grupo Familiar</h2>
                {family.length === 0 ? (
                  <p className="text-gray-500">No hay familiares registrados.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {family.map((member: { id: string, fullName?: string, name?: string, role?: string, relation?: string, status?: unknown }) => {
                      const memberName = member.fullName || member.name || 'Desconocido';
                      const memberRelation = member.role === 'ADMIN' ? 'Administrador' : (member.role === 'MEMBER' ? 'Miembro' : (member.relation || '-'));
                      const clientStatus = typeof member.status === 'object' && member.status !== null ? (member.status as Record<string, unknown>).clientStatus as string : member.status as string;

                      return (
                        <Card key={member.id}>
                          <CardContent className="p-4 flex justify-between items-center">
                            <div>
                              <p className="font-medium">{memberName}</p>
                              <p className="text-sm text-gray-500">{memberRelation}</p>
                            </div>
                            <Badge variant={clientStatus === 'Aprobado' ? 'success' : 'warning'}>
                              {clientStatus || 'Sin estado'}
                            </Badge>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>                )}
              </div>
            )}
          </div>
        </div>

        {/* Columna Derecha: Sidebar Sticky */}
        <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-6 self-start">
          <ReviewPanel 
            clientId={client.id} 
            initialStatus={client.status} 
            onStatusChange={(newStatus) => setClient({ ...client, status: newStatus as Client['status'] })}
          />
          <CommunicationsPanel clientId={client.id} />
        </div>
      </div>
    </div>
  );
};
