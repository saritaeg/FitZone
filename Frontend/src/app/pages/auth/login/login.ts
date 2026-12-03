import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { LoginDTO } from '../../../models/auth.models';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);

  usuario = '';
  clave = '';

  error = '';
  cargando = false;
  mostrarContrasena = false;

  iniciarSesion(): void {
    this.error = '';
    this.cargando = true;

    const datos: LoginDTO = {
      nomContraseña: this.usuario,
      contraseña: this.clave,
    };

    this.authService.login(datos).subscribe({
      next: () => {
        this.cargando = false;
        this.authService.redirigirSegunRol();
      },
      error: () => {
        this.cargando = false;
        this.error = 'Usuario o contraseña incorrectos.';
      },
    });
  }
}
