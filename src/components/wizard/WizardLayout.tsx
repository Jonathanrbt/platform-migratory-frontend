import React from 'react';
import { WizardProgress } from './WizardProgress';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';

interface WizardLayoutProps {
  children: React.ReactNode;
  title: string;
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onBack?: () => void;
  isNextDisabled?: boolean;
  isLoading?: boolean;
  steps?: string[];
  formId?: string;
  isReadOnly?: boolean;
}

export const WizardLayout = ({ 
  children, 
  title, 
  currentStep, 
  totalSteps, 
  onNext, 
  onBack,
  isNextDisabled,
  isLoading,
  steps,
  formId,
  isReadOnly
}: WizardLayoutProps) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <WizardProgress currentStep={currentStep} totalSteps={totalSteps} steps={steps} />
      
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
        <CardFooter className="flex justify-between border-t border-border bg-background/50 p-6">
          <Button 
            variant="secondary" 
            onClick={onBack} 
            disabled={currentStep === 1 || isLoading}
            type="button"
          >
            Anterior
          </Button>
          <Button 
            onClick={() => {
              console.log(`Botón ${currentStep === totalSteps ? 'Finalizar' : 'Siguiente'} cliqueado. FormId: ${formId}`);
              onNext?.();
            }} 
            disabled={isNextDisabled || isLoading}
            isLoading={isLoading}
            type={formId && !isReadOnly ? "submit" : "button"}
            form={formId && !isReadOnly ? formId : undefined}
          >
            {currentStep === totalSteps ? (isReadOnly ? 'Volver al Dashboard' : 'Finalizar') : 'Siguiente'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
