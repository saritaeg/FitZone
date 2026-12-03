import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const rolesPermitidos = route.data['roles'] as string[] | undefined;
  const rolActual = authService.getRol();

  if (rolesPermitidos && rolActual && !rolesPermitidos.includes(rolActual)) {
    authService.redirigirSegunRol();
    return false;
  }

  return true;
};
