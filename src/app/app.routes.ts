
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cataleg',
    pathMatch: 'full'
  },
  {
    path: '',
    // Càrrega diferida de les rutes de la secció del catàleg.
    loadChildren: () =>
      import('./features/cataleg/cataleg.routes')
        .then(m => m.catalegRoutes)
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
