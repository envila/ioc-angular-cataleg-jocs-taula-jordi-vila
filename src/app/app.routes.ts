
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cataleg',
    pathMatch: 'full'
  },
  {
    path: 'cataleg',
    title: 'Catàleg de jocs',
    loadComponent: () =>
      import('./pages/cataleg/cataleg.component')
        .then(m => m.Cataleg)
  },
  {
    path: 'jocs/:id',
    title: 'Detall del joc',
    loadComponent: () =>
      import('./pages/detall-joc/detall-joc.component')
        .then(m => m.DetallJoc)
  },
  {
    path: 'historial',
    title: 'Historial de cerques',
    loadComponent: () =>
      import('./pages/historial/historial.component')
        .then(m => m.Historial)
  },
  {
    path: 'preferits',
    title: 'Els meus preferits',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/preferits/preferits.component')
        .then(m => m.Preferits)
  },
  {
    path: 'login',
    title: 'Inici de sessió',
    loadComponent: () =>
      import('./pages/login/login.component')
        .then(m => m.Login)
  },
  {
    path: '**',
    redirectTo: 'cataleg'
  }
];
