import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SocioService } from '../../../services/socio.services';
import { SocioDTO } from '../../../models/socio.models';

@Component({
  selector: 'app-socios',
  imports: [FormsModule, CommonModule],
  templateUrl: './socios.html',
  styleUrl: './socios.css',
})
export class Socios implements OnInit {
  private socioService = inject(SocioService);

  socios: SocioDTO[] = [];

  nombre = '';
  estado = '';

  pagina = 0;
  tamanio = 10;
  totalPaginas = 0;
  totalSocios = 0;

  cargando = false;
  error = '';

  ngOnInit(): void {
    this.buscarSocios();
  }

  buscarSocios(): void {
    this.cargando = true;
    this.error = '';

    this.socioService.buscarSocios(this.pagina, this.tamanio, this.nombre, this.estado).subscribe({
      next: (respuesta) => {
        this.socios = respuesta.content;
        this.totalPaginas = respuesta.totalPages;
        this.totalSocios = respuesta.totalElements;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al obtener los socios:', error);
        this.error = 'No se han podido cargar los socios.';
        this.cargando = false;
      },
    });
  }

  filtrar(): void {
    this.pagina = 0;
    this.buscarSocios();
  }

  paginaAnterior(): void {
    if (this.pagina > 0) {
      this.pagina--;
      this.buscarSocios();
    }
  }

  paginaSiguiente(): void {
    if (this.pagina + 1 < this.totalPaginas) {
      this.pagina++;
      this.buscarSocios();
    }
  }
}
