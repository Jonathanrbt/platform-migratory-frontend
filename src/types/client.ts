import type { User } from './auth';

export type ClientStatus = 
  | 'Registro incompleto' 
  | 'En revisión por abogado' 
  | 'Pendiente'
  | 'Requiere subsanación'
  | 'En proceso' 
  | 'Aprobado' 
  | 'Rechazado'
  | 'Rechazado (Regla Legal)'
  | 'Archivado'
  | 'Error en Sistema';

export type Sexo = 'Masculino' | 'Femenino' | 'Otro';
export type EstadoCivil = 'Soltero/a' | 'Casado/a' | 'Divorciado/a' | 'Viudo/a' | 'Pareja de hecho';
export type EntryWay = 'Aérea' | 'Terrestre' | 'Marítima';
export type YesNo = 'Sí' | 'No';

export interface Document {
  id: string;
  name: string;
  type: string;
  status: 'Analizando' | 'Error IA' | 'Correcto';
  url: string;
  createdAt: string;
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  nacionalidad?: string;
  countryOfBirth?: string;
  fechaNacimiento?: string;
  sexo?: Sexo;
  estadoCivil?: EstadoCivil;
  direccion?: string;
  province?: string;
  municipality?: string;
  // Paso 2: Situación
  entryDate?: string;
  entryWay?: EntryWay;
  stayDuration?: string;
  isRegisteredInTownHall?: YesNo;
  townHallRegistrationDate?: string;
  // Paso 3: Antecedentes
  hasCriminalRecord?: YesNo;
  criminalRecordCountry?: string;
  criminalRecordDate?: string;
  
  status: ClientStatus;
  riesgoIA?: 'Bajo' | 'Medio' | 'Alto';
  documents?: Document[];
  notes?: Note[];
  validations?: {
    lastValidationStatus?: string;
    pendingNotesCount?: number;
  };
  createdAt: string;
  updatedAt: string;
  assignedLawyerId?: string;
}

export interface Note {
  id: string;
  clientId: string;
  authorId: string;
  content: string;
  category: string;
  priority: 'Alta' | 'Media' | 'Baja';
  createdAt: string;
  author?: User;
}

export interface ProgressResponse {
  formProgress: number;
  docsProgress: number;
  totalProgress: number;
}
