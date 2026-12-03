import { SocioDTO } from './socio.models';

export interface PlanSocioDTO {
  nombre: string;
  precioMensual: number;
}

export interface CuotaSocioDTO {
  mes: number;
  anio: number;
  importe: number;
  estado: string;
}

export interface ActividadDTO {
  id: number;
  nombre: string;
  dia: string;
  hora: string;
  sala: string;
  aforoMax: number;
  monitor: string;
  plazasOcupadas: number;
  plazasLibres: number;
}

export interface ReservaSocioDTO {
  actividad: string;
  dia: string;
  hora: string;
  estado: string;
}

export interface DashboardSocioDTO {
  socio: SocioDTO;
  plan: PlanSocioDTO | null;
  cuotas: CuotaSocioDTO[];
  actividades: ActividadDTO[];
  reservas: ReservaSocioDTO[];
}
