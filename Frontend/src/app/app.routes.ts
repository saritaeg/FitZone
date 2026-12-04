import { Routes } from '@angular/router';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/auth/registro/registro').then((m) => m.Registro),
  },
  {
    path: 'administrador/dashboard',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN'] },
    loadComponent: () =>
      import('./pages/administrador/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'recepcion/dashboard',
    canActivate: [roleGuard],
    data: { roles: ['RECEPCION'] },
    loadComponent: () => import('./pages/recepcion/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'socio/inicio',
    canActivate: [roleGuard],
    data: { roles: ['SOCIO'] },
    loadComponent: () => import('./pages/socio/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'recepcion/socios',
    canActivate: [roleGuard],
    data: { roles: ['RECEPCION'] },
    loadComponent: () => import('./pages/recepcion/socios/socios').then((m) => m.Socios),
  },
  {
    path: 'recepcion/torno',
    canActivate: [roleGuard],
    data: { roles: ['RECEPCION'] },
    loadComponent: () => import('./pages/recepcion/torno/torno').then((m) => m.Torno),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
