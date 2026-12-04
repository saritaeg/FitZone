import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SocioDTO, PaginaSociosDTO } from '../models/socio.models';
import { DashboardSocioDTO } from '../models/dashboard.models';

@Injectable({
  providedIn: 'root',
})
export class SocioService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/v1/socios';

  // Obtener mi ficha personal
  obtenerMiFicha(): Observable<SocioDTO> {
    return this.http.get<SocioDTO>(`${this.apiUrl}/mi-ficha`);
  }

  // Obtener mi dashboard
  obtenerMiDashboard(): Observable<DashboardSocioDTO> {
    return this.http.get<DashboardSocioDTO>(`${this.apiUrl}/mi-dashboard`);
  }

  // Buscar todos los socios con filtros y paginación
  buscarSocios(
    pagina: number = 0,
    tamanio: number = 10,
    nombre?: string,
    activo?: string,
  ): Observable<PaginaSociosDTO> {
    const params: any = {
      pagina: pagina,
      tamanio: tamanio,
    };

    if (nombre) {
      params.nombre = nombre;
    }

    if (activo) {
      params.activo = activo;
    }

    return this.http.get<PaginaSociosDTO>(this.apiUrl, { params });
  }
}
