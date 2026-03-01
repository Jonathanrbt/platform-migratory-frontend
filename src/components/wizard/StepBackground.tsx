import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';

const backgroundSchema = z.object({
  hasCriminalRecord: z.enum(["Sí", "No"]),
  criminalRecordCountry: z.string().optional(),
  criminalRecordDate: z.string().optional(),
}).refine((data) => {
  if (data.hasCriminalRecord === 'Sí' && !data.criminalRecordCountry) return false;
  return true;
}, {
  message: "El país es requerido",
  path: ["criminalRecordCountry"]
});

type BackgroundForm = z.infer<typeof backgroundSchema>;

interface StepBackgroundProps {
  defaultValues?: Partial<BackgroundForm>;
  onSubmit: (data: BackgroundForm) => void;
}

export const StepBackground = ({ defaultValues, onSubmit }: StepBackgroundProps) => {
  const { register, handleSubmit, control, formState: { errors } } = useForm<BackgroundForm>({
    resolver: zodResolver(backgroundSchema),
    defaultValues: {
      hasCriminalRecord: defaultValues?.hasCriminalRecord || 'No',
      ...defaultValues
    },
  });

  const hasRecord = useWatch({ control, name: "hasCriminalRecord" });

  return (
    <form id="step-background" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Antecedentes Penales</h3>
        <p className="text-sm text-gray-500">
          ¿Tienes antecedentes penales en España o en tu país de origen en los últimos 5 años?
        </p>
        
        <div className="flex items-center space-x-4 h-10">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              type="radio" 
              value="No" 
              {...register("hasCriminalRecord")}
              className="text-primary focus:ring-primary"
            />
            <span>No, no tengo antecedentes</span>
          </label>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              type="radio" 
              value="Sí" 
              {...register("hasCriminalRecord")}
              className="text-primary focus:ring-primary"
            />
            <span>Sí, tengo antecedentes</span>
          </label>
        </div>
        {errors.hasCriminalRecord && (
          <p className="text-sm text-error">{errors.hasCriminalRecord.message}</p>
        )}

        {hasRecord === 'Sí' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 animate-in fade-in slide-in-from-top-2">
            <Input 
              label="País de los antecedentes" 
              placeholder="Ej: Venezuela" 
              {...register("criminalRecordCountry")} 
              error={errors.criminalRecordCountry?.message}
            />
            <Input 
              label="Fecha aproximada" 
              placeholder="Ej: Enero 2015" 
              {...register("criminalRecordDate")} 
              error={errors.criminalRecordDate?.message}
            />
          </div>
        )}
      </div>
    </form>
  );
};
