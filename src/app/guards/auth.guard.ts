
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Permet l'accés si l'usuari està autenticat.
  if (authService.autenticat()) {
    return true;
  }

  // Redirigeix a l'inici de sessió i conserva la ruta sol·licitada.
  return router.createUrlTree(['/login'], {
    queryParams: {
      returnUrl: state.url
    }
  });
};
