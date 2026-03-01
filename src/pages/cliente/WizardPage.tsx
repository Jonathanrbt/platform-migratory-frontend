import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../../components/wizard/WizardLayout';
import { StepPersonalData } from '../../components/wizard/StepPersonalData';
import { StepSituation } from '../../components/wizard/StepSituation';
import { StepBackground } from '../../components/wizard/StepBackground';
import { clientService } from '../../services/clientService';
import { useAuth } from '../../hooks/useAuth';
import { useClientProfile } from '../../hooks/useClients';
import { Loader2 } from 'lucide-react';
import { Alert } from '../../components/ui/Alert';
import { Modal } from '../../components/ui/Modal';

const STEPS = [
  { id: 'personal', title: 'Datos Personales', formId: 'step-personal-data' },
  { id: 'situation', title: 'Situación en España', formId: 'step-situation' },
  { id: 'background', title: 'Antecedentes', formId: 'step-background' },
] as const;

export const WizardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: client, isLoading: isClientLoading } = useClientProfile();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, unknown>>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    // Si el cliente ya está en un estado avanzado, redirigir al dashboard
    if (client && client.status !== 'Registro incompleto') {
      navigate('/cliente/dashboard', { replace: true });
    }
  }, [client, navigate]);

  if (isClientLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleFinalSubmit = async () => {
    setShowConfirmModal(false);
    console.log("Enviando formulario de registro (Wizard)...", formData);
    
    try {
      setIsSubmitting(true);
      setError(null);
      
      // Aseguramos que el email sea el del usuario logueado
      const finalData = {
        ...formData,
        email: user?.email,
      };

      if (!client) {
        // Registro inicial por primera vez
        await clientService.createClient(finalData);
      } else {
        // Actualización de datos existentes
        await clientService.updateClient(client.id, finalData);
      }
      
      navigate('/cliente/dashboard');
    } catch (err: unknown) {
      console.error('Error submitting wizard:', err);
      const errorObj = err as Error;
      setError(errorObj.message || 'Ha ocurrido un error al guardar los datos');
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
      // Abrir modal de confirmación en lugar de window.confirm
      setShowConfirmModal(true);
    }
  };

  const handleBack = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepPersonalData defaultValues={formData} onSubmit={handleNextStep} />;
      case 2:
        return <StepSituation defaultValues={formData} onSubmit={handleNextStep} />;
      case 3:
        return <StepBackground defaultValues={formData} onSubmit={handleNextStep} />;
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
      formId={currentStepInfo.formId}
      isLoading={isSubmitting}
    >
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleFinalSubmit}
        title="Enviar Solicitud"
        description="¿Estás seguro de que deseas enviar el formulario? Esta acción iniciará formalmente tu proceso de regularización."
        confirmText="Sí, enviar ahora"
        cancelText="Revisar datos"
      />

      <div className="wizard-step-container">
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
