import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';
import { Edit3, ArrowRight, ShieldAlert } from 'lucide-react';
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

const FIELD_TRANSLATIONS: Record<string, string> = {
  firstName: 'Nombre',
  lastName: 'Apellidos',
  fechaNacimiento: 'Fecha de Nacimiento',
  sexo: 'Sexo',
  estadoCivil: 'Estado Civil',
  nacionalidad: 'Nacionalidad',
  countryOfBirth: 'País de Nacimiento',
  email: 'Correo Electrónico',
  phone: 'Teléfono',
  direccion: 'Dirección',
  province: 'Provincia',
  municipality: 'Municipio',
  entryDate: 'Fecha de Entrada a España',
  entryWay: 'Vía de Entrada',
  stayDuration: 'Tiempo de Estancia (Meses)',
  isRegisteredInTownHall: '¿Está empadronado?',
  townHallRegistrationDate: 'Fecha de Empadronamiento',
  hasCriminalRecord: '¿Tiene antecedentes penales?',
  criminalRecordCountry: 'País de los Antecedentes',
  criminalRecordDate: 'Fecha de los Antecedentes',
  documentType: 'Tipo de Documento',
  documentTypeOther: 'Otro Tipo de Documento',
  documentNumber: 'Número de Documento',
};

const formatValue = (val: unknown): string => {
  if (val === true || val === 'Sí') return 'Sí';
  if (val === false || val === 'No') return 'No';
  if (val === '' || val === null || val === undefined) return 'Vacío';
  return String(val);
};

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
  const [alertInfo, setAlertInfo] = useState<{ type: 'success' | 'warning' | 'error', message: string, title?: string } | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [changesDiff, setChangesDiff] = useState<{diff: Record<string, {old: any, new: any}>, payload: Record<string, any>} | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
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
    setAlertInfo(null);
    const diffResult = getObjectDiff(client, sectionData);
    if (Object.keys(diffResult.payload).length === 0) {
      setAlertInfo({ type: 'warning', title: 'Aviso', message: 'No hay cambios para guardar.' });
      return;
    }
    setChangesDiff(diffResult);
    setShowConfirmModal(true);
  };

  const handleConfirmProfileUpdate = async () => {
    if (!client || !id || !changesDiff) return;
    try {
      const updated = await clientService.updateClient(id, changesDiff.payload);
      setClient({ ...client, ...updated });
      setAlertInfo({ type: 'success', title: 'Éxito', message: 'Perfil actualizado correctamente.' });
      setIsEditingForm(false);
      setShowConfirmModal(false);
    } catch (error) {
      setAlertInfo({ type: 'error', title: 'Error', message: error instanceof Error ? error.message : "Error al actualizar" });
      setShowConfirmModal(false);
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
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmProfileUpdate}
        title="Confirmar Cambios del Cliente"
        description="Por favor revisa los cambios que estás a punto de aplicar al perfil del cliente. Solo se guardarán los campos modificados."
        confirmText="Guardar Cambios"
        cancelText="Revisar datos"
        maxWidth="max-w-lg"
      >
        {changesDiff && Object.keys(changesDiff.diff).length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-3 text-primary">
              <Edit3 className="w-4 h-4" />
              <h4 className="text-sm font-semibold uppercase tracking-wider">Resumen de Modificaciones</h4>
            </div>
            
            <div className="max-h-[40vh] overflow-y-auto pr-2 space-y-2 custom-scrollbar">
              {Object.entries(changesDiff.diff).map(([key, value], index) => {
                return (
                  <div 
                    key={key} 
                    className="group relative flex flex-col bg-white border border-gray-100 rounded-lg p-2.5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
                  >
                    <span className="text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
                      {FIELD_TRANSLATIONS[key] || key}
                    </span>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-0.5">
                      <div className="flex-1 bg-red-50/50 text-red-600 px-2.5 py-1.5 rounded-md border border-red-100/50 line-through decoration-red-300 text-xs font-medium relative overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-1 bg-red-400"></div>
                        {formatValue(value.old)}
                      </div>
                      
                      <div className="hidden sm:flex items-center justify-center text-gray-300 group-hover:text-primary/50 transition-colors">
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <div className="sm:hidden flex items-center justify-center text-gray-300 group-hover:text-primary/50 transition-colors py-0.5">
                        <ArrowRight className="w-3 h-3 rotate-90" />
                      </div>
                      
                      <div className="flex-1 bg-green-50/50 text-green-700 px-2.5 py-1.5 rounded-md border border-green-100/50 text-xs font-semibold relative overflow-hidden shadow-inner shadow-green-100/20">
                        <div className="absolute inset-y-0 left-0 w-1 bg-green-500"></div>
                        {formatValue(value.new)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-4 flex items-start gap-2 bg-blue-50/50 p-3 rounded-lg border border-blue-100 text-blue-800 text-xs">
              <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-600" />
              <p className="leading-relaxed">Estos cambios modificarán directamente el expediente del cliente y podrían afectar a su estado.</p>
            </div>
          </div>
        )}
      </Modal>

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
                  <Button variant="outline" onClick={() => {
                    setIsEditingForm(!isEditingForm);
                    setAlertInfo(null);
                  }}>
                    {isEditingForm ? 'Cancelar Edición' : 'Editar Formulario'}
                  </Button>
                </div>

                {alertInfo && (
                  <Alert variant={alertInfo.type} title={alertInfo.title} onClose={() => setAlertInfo(null)} className="mb-4">
                    {alertInfo.message}
                  </Alert>
                )}

                {!isEditingForm ? (
                  <div className="space-y-8">
                    <Card>
                      <CardHeader><CardTitle>Datos Personales</CardTitle></CardHeader>
                      <CardContent className="space-y-4 text-sm mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-500 block">Nombre</span>
                            <span className="font-medium">{client.firstName || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Apellidos</span>
                            <span className="font-medium">{client.lastName || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Tipo de Documento</span>
                            <span className="font-medium">{client.documentType || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Número de Documento</span>
                            <span className="font-medium">{client.documentNumber || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Fecha de Nacimiento</span>
                            <span className="font-medium">{client.fechaNacimiento ? new Date(client.fechaNacimiento).toLocaleDateString() : '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Sexo</span>
                            <span className="font-medium">{client.sexo || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Estado Civil</span>
                            <span className="font-medium">{client.estadoCivil || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Nacionalidad</span>
                            <span className="font-medium">{client.nacionalidad || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">País de Nacimiento</span>
                            <span className="font-medium">{client.countryOfBirth || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Email</span>
                            <span className="font-medium">{client.email || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Teléfono</span>
                            <span className="font-medium">{client.phone || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Dirección</span>
                            <span className="font-medium">{client.direccion || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Provincia</span>
                            <span className="font-medium">{client.province || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Municipio</span>
                            <span className="font-medium">{client.municipality || '-'}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader><CardTitle>Situación en España</CardTitle></CardHeader>
                      <CardContent className="space-y-4 text-sm mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-500 block">Fecha de Entrada a España</span>
                            <span className="font-medium">{client.entryDate ? new Date(client.entryDate).toLocaleDateString() : '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Vía de Entrada</span>
                            <span className="font-medium">{client.entryWay || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Tiempo de Estancia (Meses)</span>
                            <span className="font-medium">{client.stayDuration || '-'}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">¿Está empadronado?</span>
                            <span className="font-medium">{client.isRegisteredInTownHall || '-'}</span>
                          </div>
                          {client.isRegisteredInTownHall === 'Sí' && (
                            <div>
                              <span className="text-gray-500 block">Fecha de Empadronamiento</span>
                              <span className="font-medium">{client.townHallRegistrationDate ? new Date(client.townHallRegistrationDate).toLocaleDateString() : '-'}</span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader><CardTitle>Antecedentes Penales</CardTitle></CardHeader>
                      <CardContent className="space-y-4 text-sm mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-500 block">¿Tiene antecedentes penales?</span>
                            <span className="font-medium">{client.hasCriminalRecord || '-'}</span>
                          </div>
                          {client.hasCriminalRecord === 'Sí' && (
                            <>
                              <div>
                                <span className="text-gray-500 block">País de los Antecedentes</span>
                                <span className="font-medium">{client.criminalRecordCountry || '-'}</span>
                              </div>
                              <div>
                                <span className="text-gray-500 block">Fecha de los Antecedentes</span>
                                <span className="font-medium">{client.criminalRecordDate ? new Date(client.criminalRecordDate).toLocaleDateString() : '-'}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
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
        <div className="lg:col-span-1 flex flex-col gap-6 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="shrink-0">
            <ReviewPanel 
              clientId={client.id} 
              initialStatus={client.status} 
              onStatusChange={(newStatus) => setClient({ ...client, status: newStatus as Client['status'] })}
            />
          </div>
          <div className="flex-1 min-h-[400px] lg:min-h-0 flex flex-col overflow-hidden pb-4">
            <CommunicationsPanel clientId={client.id} />
          </div>
        </div>
      </div>
    </div>
  );
};
