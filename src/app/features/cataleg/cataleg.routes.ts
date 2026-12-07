
import { Routes } from '@angular/router';

// Rutes de la secció del catàleg de jocs.
export const catalegRoutes: Routes = [
  {
    path: 'cataleg',
    title: 'Catàleg de jocs',
    loadComponent: () =>
      import('../../pages/cataleg/cataleg.component')
        .then(m => m.Cataleg)
  },
  {
    path: 'jocs/:id',
    title: 'Detall del joc',
    loadComponent: () =>
      import('../../pages/detall-joc/detall-joc.component')
        .then(m => m.DetallJoc)
  }
];
