import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { interval, Subscription } from 'rxjs';

import { AccesoService } from '../../../services/acceso.services';
import { AuthService } from '../../../services/auth.service';
import { AforoDTO, ResultadoEntradaDTO } from '../../../models/torno.models';
import { AccesoAdminDTO } from '../../../models/acceso-admin.models';

@Component({
  selector: 'app-torno',
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './torno.html',
  styleUrl: './torno.css',
})
export class Torno implements OnInit, OnDestroy {
  private accesoService = inject(AccesoService);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  private actualizacionAutomatica?: Subscription;

  dni = '';
  aforo: AforoDTO | null = null;
  resultado: ResultadoEntradaDTO | null = null;
  ultimosAccesos: AccesoAdminDTO[] = [];

  cargando = false;
  cargandoAccesos = false;
  error = '';

  ngOnInit(): void {
    this.actualizarAforo();
    this.cargarUltimosAccesos();

    this.actualizacionAutomatica = interval(10000).subscribe(() => {
      this.actualizarAforo();
      this.cargarUltimosAccesos();
    });
  }

  ngOnDestroy(): void {
    this.actualizacionAutomatica?.unsubscribe();
  }

  cerrarSesion(): void {
    this.authService.logout();
  }

  actualizarAforo(): void {
    this.accesoService.obtenerAforo().subscribe({
      next: (respuesta) => {
        this.aforo = respuesta;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se ha podido consultar el aforo.';
        this.cdr.detectChanges();
      },
    });
  }

  cargarUltimosAccesos(): void {
    this.cargandoAccesos = true;
    this.cdr.detectChanges();

    this.accesoService.obtenerAccesosDashboard().subscribe({
      next: (respuesta) => {
        this.ultimosAccesos = respuesta;
        this.cargandoAccesos = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargandoAccesos = false;
        this.cdr.detectChanges();
      },
    });
  }

  registrarEntrada(): void {
    this.registrarAcceso('entrada');
  }

  registrarSalida(): void {
    this.registrarAcceso('salida');
  }

  private registrarAcceso(tipo: 'entrada' | 'salida'): void {
    if (!this.dni.trim()) {
      this.error = 'Introduce el DNI del socio.';
      return;
    }

    this.error = '';
    this.resultado = null;
    this.cargando = true;

    const datos = { dni: this.dni.trim() };

    const peticion =
      tipo === 'entrada'
        ? this.accesoService.registrarEntrada(datos)
        : this.accesoService.registrarSalida(datos);

    peticion.subscribe({
      next: (respuesta) => {
        this.resultado = respuesta;
        this.cargando = false;

        this.actualizarAforo();
        this.cargarUltimosAccesos();

        if (respuesta.permitido) {
          this.dni = '';
        }

        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se ha podido registrar el acceso.';
        this.cargando = false;

        this.cargarUltimosAccesos();
        this.cdr.detectChanges();
      },
    });
  }
}
