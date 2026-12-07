
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-preferits',
  template: `
    <section class="preferits">
      <h2>Els meus preferits</h2>

      <div class="panell-personal">
        <p class="sessio-activa">
          Sessió iniciada correctament.
        </p>

        <p>Benvingut, Jordi!</p>

        <p>
          Espai personal per consultar els jocs preferits.
        </p>

        <button type="button" (click)="tancarSessio()">
          Tanca sessió
        </button>
      </div>
    </section>
  `,
  styles: [`
    h2 {
      margin-top: 0;
      color: #183153;
    }

    .panell-personal {
      padding: 1.5rem;
      border: 1px solid #dce4ee;
      border-radius: 14px;
      background: #ffffff;
    }

    .sessio-activa {
      padding: 1rem;
      border-radius: 8px;
      background: #e6f4ea;
      color: #236b38;
      font-weight: 700;
    }

    button {
      margin-top: 1rem;
      padding: 0.75rem 1rem;
      border: 0;
      border-radius: 8px;
      background: #3566a8;
      color: #ffffff;
      font-weight: 700;
      cursor: pointer;
    }

    button:hover {
      background: #284f85;
    }

    button:focus-visible {
      outline: 3px solid #2878b5;
      outline-offset: 3px;
    }
  `]
})
export class Preferits {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Tanca la sessió i redirigeix al catàleg.
  tancarSessio(): void {
    this.authService.tancarSessio();
    this.router.navigate(['/cataleg']);
  }
}
