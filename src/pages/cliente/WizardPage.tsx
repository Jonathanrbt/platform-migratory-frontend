import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { WizardLayout } from '../../components/wizard/WizardLayout';
import { StepPersonalData } from '../../components/wizard/StepPersonalData';
import { StepSituation } from '../../components/wizard/StepSituation';
import { StepBackground } from '../../components/wizard/StepBackground';
import { clientService } from '../../services/clientService';
import { useAuth } from '../../hooks/useAuth';
import { useClientProfile } from '../../hooks/useClients';
import { Loader2, ArrowRight, Edit3, ShieldAlert } from 'lucide-react';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';
import { getObjectDiff } from '../../utils/objectDiff';

const STEPS = [
  { id: 'personal', title: 'Datos Personales', formId: 'step-personal-data' },
  { id: 'situation', title: 'Situación en España', formId: 'step-situation' },
  { id: 'background', title: 'Antecedentes', formId: 'step-background' },
] as const;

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

const formatClientData = (clientData: Record<string, unknown>) => {
  return Object.fromEntries(
    Object.entries(clientData).map(([key, value]) => {
      if (value === null) return [key, ''];
      if ((key === 'fechaNacimiento' || key === 'entryDate' || key === 'townHallRegistrationDate' || key === 'criminalRecordDate') && typeof value === 'string') {
        return [key, value.split('T')[0]];
      }
      return [key, value];
    })
  );
};

export const WizardPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { data: client, isLoading: isClientLoading } = useClientProfile();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [changesDiff, setChangesDiff] = useState<{diff: Record<string, {old: any, new: any}>, payload: Record<string, any>} | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Determinar si es de solo lectura (modo visualización)
  const isReadOnly = client ? !['Registro incompleto', 'Requiere subsanación', 'Rechazado'].includes(client.status) : false;

  useEffect(() => {
    if (!isClientLoading && !isInitialized) {
      setFormData({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        documentType: user?.documentType || '',
        documentNumber: user?.documentNumber || '',
        ...(client ? formatClientData(client as unknown as Record<string, unknown>) : {})
      });
      setIsInitialized(true);
    }
  }, [client, isClientLoading, isInitialized, user]);

  if (isClientLoading || !isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleFinalSubmit = async () => {
    if (isReadOnly) {
      navigate('/cliente/dashboard');
      return;
    }

    setShowConfirmModal(false);
    console.log("Enviando formulario de registro (Wizard)...", formData);
    
    try {
      setIsSubmitting(true);
      setError(null);
      
      const baseData = {
        ...formData,
        email: user?.email, // Siempre aseguramos el email del usuario logueado
      };

      if (!client) {
        // Registro inicial por primera vez
        await clientService.createClient(baseData);
      } else {
        // Actualización de datos existentes (Diff)
        const payloadToUpdate = changesDiff?.payload || {};
        if (Object.keys(payloadToUpdate).length > 0) {
          await clientService.updateClient(client.id, payloadToUpdate);
        }
      }
      
      await queryClient.invalidateQueries({ queryKey: ['client'] });
      
      navigate('/cliente/dashboard');
    } catch (err: unknown) {
      console.error('Error submitting wizard:', err);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const errorObj = err as any;
      const errorMessage = errorObj.response?.data?.error?.message || errorObj.response?.data?.message || errorObj.message || 'Ha ocurrido un error al guardar los datos';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextStep = (data: Record<string, unknown>) => {
    const updatedData = { ...formData, ...data };
    setFormData(updatedData);
    setError(null);
    
    if (currentStep < STEPS.length) {
      setCurrentStep((prev) => prev + 1);
    } else {
      if (isReadOnly) {
        navigate('/cliente/dashboard');
        return;
      }

      if (client) {
        // Calcular diferencias respecto a los datos originales en BD
        const { diff, payload } = getObjectDiff(client, updatedData);
        if (Object.keys(payload).length === 0) {
          // No hubo cambios reales, simplemente redirigimos y guardamos "éxito"
          navigate('/cliente/dashboard');
          return;
        }
        setChangesDiff({ diff, payload });
      } else {
        // Si no hay cliente (primer registro), el diff es todo nuevo
        setChangesDiff(null);
      }
      
      setShowConfirmModal(true);
    }
  };

  const handleBack = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleNextReadOnly = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep((prev) => prev + 1);
    } else {
      navigate('/cliente/dashboard');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepPersonalData defaultValues={formData} onSubmit={handleNextStep} isReadOnly={isReadOnly} />;
      case 2:
        return <StepSituation defaultValues={formData} onSubmit={handleNextStep} isReadOnly={isReadOnly} />;
      case 3:
        return <StepBackground defaultValues={formData} onSubmit={handleNextStep} isReadOnly={isReadOnly} />;
      default:
        return null;
    }
  };

  const currentStepInfo = STEPS[currentStep - 1];

  return (
    <WizardLayout
      title={currentStepInfo.title}
      currentStep={currentStep}
      totalSteps={STEPS.length}
      steps={STEPS.map(s => s.title)}
      onBack={handleBack}
      onNext={isReadOnly ? handleNextReadOnly : undefined}
      formId={currentStepInfo.formId}
      isLoading={isSubmitting}
      isReadOnly={isReadOnly}
    >
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleFinalSubmit}
        title="Confirmar Cambios"
        description={!client ? "¿Estás seguro de que deseas enviar el formulario? Esta acción iniciará formalmente tu proceso de regularización." : "Por favor revisa los cambios que estás a punto de enviar. Solo se enviarán los campos modificados."}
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
              <p className="leading-relaxed">Revisa cuidadosamente los cambios. Una vez guardados, estos datos serán parte formal de tu proceso de regularización.</p>
            </div>
          </div>
        )}
      </Modal>

      <div className="wizard-step-container">
        {isReadOnly && (
          <Alert variant="warning" className="mb-6" title="Modo Solo Lectura">
            Tu formulario actual se encuentra en un estado que no permite edición ({client?.status}).
          </Alert>
        )}
        {error && (
          <Alert variant="error" className="mb-6" title="Error de validación">
            {error}
          </Alert>
        )}
        {renderStep()}
      </div>
    </WizardLayout>
  );
};
