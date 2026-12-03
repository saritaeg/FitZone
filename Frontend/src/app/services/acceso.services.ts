import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardAdminDTO } from '../models/dashboard-admin.models';
import { AccesoAdminDTO } from '../models/acceso-admin.models';

@Injectable({
  providedIn: 'root',
})
export class AccesoService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/v1/accesos';

  obtenerEstadisticasDashboard(): Observable<DashboardAdminDTO> {
    return this.http.get<DashboardAdminDTO>(`${this.apiUrl}/dashboard`);
  }
  obtenerAccesosDashboard(): Observable<AccesoAdminDTO[]> {
    return this.http.get<AccesoAdminDTO[]>(`${this.apiUrl}/dashboard/accesos`);
  }
}
