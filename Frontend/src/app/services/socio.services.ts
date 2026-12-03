import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SocioDTO } from '../models/socio.models';
import { DashboardSocioDTO } from '../models/dashboard.models';

@Injectable({
  providedIn: 'root',
})
export class SocioService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/v1/socios';

  obtenerMiFicha(): Observable<SocioDTO> {
    return this.http.get<SocioDTO>(`${this.apiUrl}/mi-ficha`);
  }

  obtenerMiDashboard(): Observable<DashboardSocioDTO> {
    return this.http.get<DashboardSocioDTO>(`${this.apiUrl}/mi-dashboard`);
  }
}
