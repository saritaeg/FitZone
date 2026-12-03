import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { AltaSocioDTO, LoginDTO, TokenDTO } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private readonly apiUrl = 'http://localhost:8080';
  private readonly STORAGE_KEY = 'fitzone_session';

  private esNavegador(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(datos: LoginDTO): Observable<TokenDTO> {
    return this.http.post<TokenDTO>(`${this.apiUrl}/usuarios/login`, datos).pipe(
      tap((res) => {
        if (this.esNavegador()) {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(res));
        }
      }),
    );
  }

  registrarSocio(datos: AltaSocioDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/v1/socios`, datos);
  }

  logout(): void {
    if (this.esNavegador()) {
      localStorage.removeItem(this.STORAGE_KEY);
    }

    this.router.navigate(['/login']);
  }

  getSesion(): TokenDTO | null {
    if (!this.esNavegador()) {
      return null;
    }

    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TokenDTO) : null;
  }

  getToken(): string | null {
    return this.getSesion()?.token ?? null;
  }

  getRol(): string | null {
    return this.getSesion()?.rol ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  redirigirSegunRol(): void {
    const rol = this.getRol();

    if (rol === 'ADMIN') {
      this.router.navigate(['/administrador/dashboard']);
    } else if (rol === 'RECEPCION') {
      this.router.navigate(['/recepcion/dashboard']);
    } else if (rol === 'SOCIO') {
      this.router.navigate(['/socio/inicio']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}
