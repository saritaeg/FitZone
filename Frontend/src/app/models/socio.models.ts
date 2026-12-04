export interface SocioDTO {
  id: number;
  nombre: string;
  apellidos: string;
  matricula: string | null;
  telefono: string;
  email: string;
  dni: string;
  fechaAlta: string;
  activo: string;
}

export interface PaginaSociosDTO {
  content: SocioDTO[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
