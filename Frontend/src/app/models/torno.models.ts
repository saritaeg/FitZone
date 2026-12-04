export interface AforoDTO {
  personasDentro: number;
  aforoMaximo: number;
}

export interface EntradaDTO {
  dni: string;
}

export interface ResultadoEntradaDTO {
  permitido: boolean;
  mensaje: string;
  motivo: string | null;
}
