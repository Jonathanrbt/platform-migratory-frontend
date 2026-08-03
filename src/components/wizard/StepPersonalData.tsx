import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { PROVINCES, MUNICIPALITIES_BY_PROVINCE } from '../../utils/spain-locations';

const personalDataSchema = z.object({
  documentType: z.string().min(1, "Selecciona un tipo de documento"),
  documentTypeOther: z.string().optional(),
  documentNumber: z.string().min(1, "El número de documento es requerido"),
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "Los apellidos deben tener al menos 2 caracteres"),
  fechaNacimiento: z.string().refine((date) => {
    const d = new Date(date);
    return d.toString() !== 'Invalid Date';
  }, {
    message: "Fecha de nacimiento inválida",
  }),
  nacionalidad: z.string().min(2, "Campo requerido"),
  countryOfBirth: z.string().min(2, "Campo requerido"),
  sexo: z.enum(["Masculino", "Femenino", "Otro"]),
  estadoCivil: z.enum(["Soltero/a", "Casado/a", "Divorciado/a", "Viudo/a", "Pareja de hecho"]),
  email: z.string().email("Correo electrónico inválido"),
  phone: z.string().min(7, "Teléfono inválido"),
  direccion: z.string().min(5, "La dirección debe ser más detallada"),
  province: z.string().min(1, "Selecciona una provincia"),
  municipality: z.string().min(1, "Selecciona un municipio"),
}).refine((data) => {
  if (data.documentType === 'Otro' && (!data.documentTypeOther || data.documentTypeOther.trim() === '')) return false;
  return true;
}, {
  message: "Especifica el otro tipo de documento",
  path: ["documentTypeOther"],
});

type PersonalDataForm = z.infer<typeof personalDataSchema>;

interface StepPersonalDataProps {
  defaultValues?: Partial<PersonalDataForm>;
  onSubmit: (data: PersonalDataForm) => void;
  isReadOnly?: boolean;
}

export const StepPersonalData = ({ defaultValues, onSubmit, isReadOnly }: StepPersonalDataProps) => {
  const knownTypes = ['DNI', 'NIE', 'Pasaporte', 'TIE'];
  const isKnownType = !defaultValues?.documentType || knownTypes.includes(defaultValues.documentType);
  
  const mappedDefaultValues = {
    ...defaultValues,
    documentType: isKnownType ? (defaultValues?.documentType || '') : 'Otro',
    documentTypeOther: isKnownType ? '' : defaultValues?.documentType
  };

  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<PersonalDataForm>({
    resolver: zodResolver(personalDataSchema),
    values: mappedDefaultValues as PersonalDataForm,
  });

  const selectedProvince = useWatch({ control, name: "province" });
  const selectedType = useWatch({ control, name: "documentType" });
  const availableMunicipalities = selectedProvince ? (MUNICIPALITIES_BY_PROVINCE[selectedProvince] || []) : [];

  const handleFormSubmit = (data: PersonalDataForm) => {
    const finalData = { ...data };
    if (finalData.documentType === 'Otro' && finalData.documentTypeOther) {
      finalData.documentType = finalData.documentTypeOther;
    }
    delete finalData.documentTypeOther;
    onSubmit(finalData);
  };

  return (
    <form id="step-personal-data" onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input disabled={isReadOnly} 
          label="Nombre" 
          placeholder="Ej: Juan" 
          {...register("firstName")} 
          error={errors.firstName?.message}
        />
        <Input disabled={isReadOnly} 
          label="Apellidos" 
          placeholder="Ej: Pérez García" 
          {...register("lastName")} 
          error={errors.lastName?.message}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Tipo de Documento</label>
          <select disabled={isReadOnly}
            {...register("documentType", {
              onChange: (e) => {
                if (e.target.value !== 'Otro') {
                  setValue('documentTypeOther', '');
                }
              }
            })}
            className={`flex h-10 w-full rounded-md border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${errors.documentType ? "border-error" : "border-border"}`}
          >
            <option value="">Selecciona una opción</option>
            <option value="DNI">DNI</option>
            <option value="NIE">NIE</option>
            <option value="Pasaporte">Pasaporte</option>
            <option value="TIE">TIE</option>
            <option value="Otro">Otro</option>
          </select>
          {errors.documentType && <p className="mt-1 text-xs text-error font-medium">{errors.documentType.message}</p>}
        </div>

        {selectedType === 'Otro' && (
          <Input disabled={isReadOnly}
            label="Especifique el Tipo de Documento"
            placeholder="Ej: Cédula"
            {...register("documentTypeOther")}
            error={errors.documentTypeOther?.message}
          />
        )}

        <Input disabled={isReadOnly}
          label="Número de Documento"
          placeholder="Ej: Y1234567Z"
          {...register("documentNumber")}
          error={errors.documentNumber?.message}
        />

        <Input disabled={isReadOnly} 
          label="Fecha de Nacimiento" 
          type="date"
          {...register("fechaNacimiento")} 
          error={errors.fechaNacimiento?.message}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Sexo</label>
          <select disabled={isReadOnly} 
            {...register("sexo")}
            className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Selecciona una opción</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
          {errors.sexo && <span className="text-sm text-error">{errors.sexo.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Estado Civil</label>
          <select disabled={isReadOnly} 
            {...register("estadoCivil")}
            className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Selecciona una opción</option>
            <option value="Soltero/a">Soltero/a</option>
            <option value="Casado/a">Casado/a</option>
            <option value="Divorciado/a">Divorciado/a</option>
            <option value="Viudo/a">Viudo/a</option>
            <option value="Pareja de hecho">Pareja de hecho</option>
          </select>
          {errors.estadoCivil && <span className="text-sm text-error">{errors.estadoCivil.message}</span>}
        </div>

        <Input disabled={isReadOnly} 
          label="Nacionalidad" 
          placeholder="Ej: Venezolana" 
          {...register("nacionalidad")} 
          error={errors.nacionalidad?.message}
        />

        <Input disabled={isReadOnly} 
          label="País de Nacimiento" 
          placeholder="Ej: Venezuela" 
          {...register("countryOfBirth")} 
          error={errors.countryOfBirth?.message}
        />

        <Input disabled={isReadOnly} 
          label="Correo Electrónico" 
          type="email"
          placeholder="ejemplo@correo.com" 
          {...register("email")} 
          error={errors.email?.message}
        />

        <Input disabled={isReadOnly} 
          label="Teléfono Móvil (WhatsApp)" 
          type="tel"
          placeholder="+34 600 000 000" 
          {...register("phone")} 
          error={errors.phone?.message}
        />
      </div>

      <div className="border-t pt-6 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Dirección en España</h3>
        <Input disabled={isReadOnly} 
          label="Calle, Número, Piso" 
          placeholder="Calle Mayor 1, 3º Izq" 
          {...register("direccion")} 
          error={errors.direccion?.message}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Provincia</label>
            <select disabled={isReadOnly} 
              {...register("province", {
                onChange: () => setValue("municipality", "")
              })}
              className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="">Selecciona provincia</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.province && <span className="text-sm text-error">{errors.province.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Municipio</label>
            <select 
              key={selectedProvince || "empty"}
              disabled={isReadOnly || !selectedProvince} 
              {...register("municipality")}
              className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:bg-background"
            >
              <option value="">Selecciona municipio</option>
              {availableMunicipalities.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.municipality && <span className="text-sm text-error">{errors.municipality.message}</span>}
          </div>
        </div>
      </div>
    </form>
  );
};
