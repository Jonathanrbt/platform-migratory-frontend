import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { Alert } from '../ui/Alert';

const situationSchema = z.object({
  entryDate: z.string().min(1, "La fecha de entrada es requerida"),
  entryWay: z.enum(["Aérea", "Terrestre", "Marítima"]),
  stayDuration: z.string().min(1, "Campo requerido"),
  isRegisteredInTownHall: z.enum(["Sí", "No"]),
  townHallRegistrationDate: z.string().optional(),
}).refine((data) => {
  if (data.isRegisteredInTownHall === 'Sí' && !data.townHallRegistrationDate) return false;
  return true;
}, {
  message: "La fecha de empadronamiento es requerida",
  path: ["townHallRegistrationDate"]
}).refine((data) => {
  if (!data.entryDate) return true;
  const entryDate = new Date(data.entryDate);
  const limitDate = new Date('2025-12-31');
  return entryDate <= limitDate;
}, {
  message: "No puedes avanzar. Fecha debe ser anterior a 31/12/2025.",
  path: ["entryDate"]
});

type SituationForm = z.infer<typeof situationSchema>;

interface StepSituationProps {
  defaultValues?: Partial<SituationForm>;
  onSubmit: (data: SituationForm) => void;
  isReadOnly?: boolean;
}

export const StepSituation = ({ defaultValues, onSubmit, isReadOnly }: StepSituationProps) => {
  const { register, handleSubmit, control, formState: { errors } } = useForm<SituationForm>({
    resolver: zodResolver(situationSchema),
    values: {
      isRegisteredInTownHall: defaultValues?.isRegisteredInTownHall || 'No',
      ...defaultValues
    } as SituationForm,
  });

  const entryDate = useWatch({ control, name: "entryDate" });
  const isRegistered = useWatch({ control, name: "isRegisteredInTownHall" });

  // Regla Legal: Fecha de entrada > 31/12/2025
  const showLegalWarning = entryDate && new Date(entryDate) > new Date('2025-12-31');

  return (
    <form id="step-situation" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {showLegalWarning && (
        <Alert variant="error">
          <p className="font-semibold">Requisito Legal No Cumplido:</p>
          <p>No cumples con el requisito legal de permanencia mínima (entrada antes del 31/12/2025). Tu solicitud no puede ser procesada ni enviada.</p>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input disabled={isReadOnly} 
          label="Fecha de Entrada en España" 
          type="date"
          {...register("entryDate")} 
          error={errors.entryDate?.message}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Vía de Entrada</label>
          <select disabled={isReadOnly} 
            {...register("entryWay")}
            className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Selecciona una opción</option>
            <option value="Aérea">Aérea</option>
            <option value="Terrestre">Terrestre</option>
            <option value="Marítima">Marítima</option>
          </select>
          {errors.entryWay && <span className="text-sm text-error">{errors.entryWay.message}</span>}
        </div>

        <Input disabled={isReadOnly} 
          label="Tiempo de Estancia" 
          placeholder="Ej: 2 años y 4 meses" 
          {...register("stayDuration")} 
          error={errors.stayDuration?.message}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">¿Estás empadronado/a?</label>
          <div className="flex items-center space-x-4 h-10">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input disabled={isReadOnly} type="radio" value="Sí" {...register("isRegisteredInTownHall")} className="text-primary focus:ring-primary" />
              <span>Sí</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input disabled={isReadOnly} type="radio" value="No" {...register("isRegisteredInTownHall")} className="text-primary focus:ring-primary" />
              <span>No</span>
            </label>
          </div>
          {errors.isRegisteredInTownHall && <span className="text-sm text-error">{errors.isRegisteredInTownHall.message}</span>}
        </div>

        {isRegistered === 'Sí' && (
          <Input disabled={isReadOnly} 
            label="Fecha de Empadronamiento" 
            type="date"
            {...register("townHallRegistrationDate")} 
            error={errors.townHallRegistrationDate?.message}
          />
        )}
      </div>
    </form>
  );
};
