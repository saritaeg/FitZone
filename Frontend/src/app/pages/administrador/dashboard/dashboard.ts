import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { AccesoService } from '../../../services/acceso.services';
import { DashboardAdminDTO } from '../../../models/dashboard-admin.models';
import { AccesoAdminDTO } from '../../../models/acceso-admin.models';
import { DecimalPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private authService = inject(AuthService);
  private accesoService = inject(AccesoService);
  private cdr = inject(ChangeDetectorRef);

  estadisticas: DashboardAdminDTO | null = null;
  accesos: AccesoAdminDTO[] = [];

  ngOnInit(): void {
    // Cargar estadísticas
    this.accesoService.obtenerEstadisticasDashboard().subscribe({
      next: (datos) => {
        this.estadisticas = datos;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error al cargar las estadísticas:', error);
      },
    });

    // Cargar accesos
    this.accesoService.obtenerAccesosDashboard().subscribe({
      next: (datos) => {
        this.accesos = datos;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error al cargar los accesos:', error);
      },
    });
  }

  get totalSocios(): number {
    return (this.estadisticas?.sociosActivos ?? 0) + (this.estadisticas?.sociosInactivos ?? 0);
  }

  get porcentajeAforo(): number {
    if (!this.estadisticas || this.estadisticas.aforoMaximo === 0) {
      return 0;
    }

    return Math.round((this.estadisticas.personasDentro / this.estadisticas.aforoMaximo) * 100);
  }

  get plazasLibres(): number {
    if (!this.estadisticas) {
      return 0;
    }

    return this.estadisticas.aforoMaximo - this.estadisticas.personasDentro;
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}
