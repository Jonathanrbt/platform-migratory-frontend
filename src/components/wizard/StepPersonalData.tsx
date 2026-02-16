import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { PROVINCES, MUNICIPALITIES_BY_PROVINCE } from '../../utils/spain-locations';
import { useEffect, useState } from 'react';

const calcularEdad = (fecha: string) => {
  if (!fecha) return 0;
  const hoy = new Date();
  const cumple = new Date(fecha);
  let edad = hoy.getFullYear() - cumple.getFullYear();
  const m = hoy.getMonth() - cumple.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) {
    edad--;
  }
  return edad;
};

const personalDataSchema = z.object({
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "Los apellidos deben tener al menos 2 caracteres"),
  fechaNacimiento: z.string().refine((date) => {
    const d = new Date(date);
    return d.toString() !== 'Invalid Date' && calcularEdad(date) >= 18;
  }, {
    message: "Debes ser mayor de 18 años",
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
});

type PersonalDataForm = z.infer<typeof personalDataSchema>;

interface StepPersonalDataProps {
  defaultValues?: Partial<PersonalDataForm>;
  onSubmit: (data: PersonalDataForm) => void;
}

export const StepPersonalData = ({ defaultValues, onSubmit }: StepPersonalDataProps) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<PersonalDataForm>({
    resolver: zodResolver(personalDataSchema),
    defaultValues,
  });

  const selectedProvince = watch("province");
  const [availableMunicipalities, setAvailableMunicipalities] = useState<string[]>([]);

  useEffect(() => {
    if (selectedProvince) {
      setAvailableMunicipalities(MUNICIPALITIES_BY_PROVINCE[selectedProvince] || []);
      // Solo limpiar si la provincia cambió y el municipio actual no pertenece a la nueva provincia
      // Pero para simplificar, si cambia la provincia, reseteamos municipio
      if (defaultValues?.province !== selectedProvince) {
        setValue("municipality", "");
      }
    } else {
      setAvailableMunicipalities([]);
    }
  }, [selectedProvince, setValue, defaultValues?.province]);

  return (
    <form id="step-personal-data" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input 
          label="Nombre" 
          placeholder="Ej: Juan" 
          {...register("firstName")} 
          error={errors.firstName?.message}
        />
        <Input 
          label="Apellidos" 
          placeholder="Ej: Pérez García" 
          {...register("lastName")} 
          error={errors.lastName?.message}
        />

        <Input 
          label="Fecha de Nacimiento" 
          type="date"
          {...register("fechaNacimiento")} 
          error={errors.fechaNacimiento?.message}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Sexo</label>
          <select 
            {...register("sexo")}
            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Selecciona una opción</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
          {errors.sexo && <span className="text-sm text-error">{errors.sexo.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Estado Civil</label>
          <select 
            {...register("estadoCivil")}
            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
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

        <Input 
          label="Nacionalidad" 
          placeholder="Ej: Venezolana" 
          {...register("nacionalidad")} 
          error={errors.nacionalidad?.message}
        />

        <Input 
          label="País de Nacimiento" 
          placeholder="Ej: Venezuela" 
          {...register("countryOfBirth")} 
          error={errors.countryOfBirth?.message}
        />

        <Input 
          label="Correo Electrónico" 
          type="email"
          placeholder="ejemplo@correo.com" 
          {...register("email")} 
          error={errors.email?.message}
        />

        <Input 
          label="Teléfono Móvil (WhatsApp)" 
          type="tel"
          placeholder="+34 600 000 000" 
          {...register("phone")} 
          error={errors.phone?.message}
        />
      </div>

      <div className="border-t pt-6 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Dirección en España</h3>
        <Input 
          label="Calle, Número, Piso" 
          placeholder="Calle Mayor 1, 3º Izq" 
          {...register("direccion")} 
          error={errors.direccion?.message}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Provincia</label>
            <select 
              {...register("province")}
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <option value="">Selecciona provincia</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.province && <span className="text-sm text-error">{errors.province.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Municipio</label>
            <select 
              {...register("municipality")}
              disabled={!selectedProvince}
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:bg-gray-100"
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
