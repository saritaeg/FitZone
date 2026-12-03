import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { SocioService } from '../../../services/socio.services';
import { SocioDTO } from '../../../models/socio.models';
import {
  DashboardSocioDTO,
  ActividadDTO,
  ReservaSocioDTO,
  CuotaSocioDTO,
} from '../../../models/dashboard.models';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  private socioService = inject(SocioService);

  socio: SocioDTO | null = null;
  dashboard: DashboardSocioDTO | null = null;

  actividades: ActividadDTO[] = [];
  reservas: ReservaSocioDTO[] = [];
  cuotas: CuotaSocioDTO[] = [];

  ngOnInit(): void {
    this.socioService.obtenerMiDashboard().subscribe({
      next: (datos) => {
        this.dashboard = datos;
        this.socio = datos.socio;
        this.actividades = datos.actividades;
        this.reservas = datos.reservas;
        this.cuotas = datos.cuotas;

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error al obtener los datos del dashboard:', error);
      },
    });
  }

  nombreMes(mes: number): string {
    const meses = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ];

    return meses[mes - 1] || '';
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}
