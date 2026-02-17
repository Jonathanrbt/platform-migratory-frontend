import { cn } from '../../utils/cn';
import { Check } from 'lucide-react';

interface WizardProgressProps {
  currentStep: number;
  totalSteps: number;
  steps?: string[];
}

export const WizardProgress = ({ currentStep, totalSteps, steps = [] }: WizardProgressProps) => {
  return (
    <div className="w-full py-4">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary transition-all duration-300 -z-10"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />

        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div key={index} className="flex flex-col items-center gap-2 bg-background px-2">
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 font-semibold text-sm",
                  isCompleted ? "bg-primary border-primary text-white" :
                  isCurrent ? "bg-white border-primary text-primary" :
                  "bg-white border-gray-300 text-gray-400"
                )}
              >
                {isCompleted ? <Check size={16} /> : stepNumber}
              </div>
              {steps[index] && (
                <span className={cn(
                  "text-xs font-medium absolute top-10 w-32 text-center transition-colors duration-300",
                  isCurrent ? "text-primary" : "text-gray-500"
                )}>
                  {steps[index]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
