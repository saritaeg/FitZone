export interface LoginDTO {
  nomContraseña: string;
  contraseña: string;
}

export interface TokenDTO {
  id: number;
  nomContraseña: string;
  rol: 'ADMIN' | 'RECEPCION' | 'SOCIO';
  token: string;
}

export interface AltaSocioDTO {
  nombre: string;
  apellidos: string;
  matricula: string;
  telefono: string;
  email: string;
  dni: string;
  idPlan: number;
  contraseña: string;
}
