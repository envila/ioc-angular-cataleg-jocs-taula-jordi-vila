
import { Component, inject, signal, DestroyRef } from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  ActivatedRoute,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly rutaActiva = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  public appName = 'Catàleg de jocs de taula';
  public studentName = 'Jordi Vila';

  public titolRuta = signal('');

  constructor() {
    this.actualitzarRuta();

    // Actualitza les molles de pa quan finalitza la navegació.
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.actualitzarRuta();
      });
  }

  // Recupera el títol de la ruta activa.
  private actualitzarRuta(): void {
    let ruta = this.rutaActiva;

    while (ruta.firstChild) {
      ruta = ruta.firstChild;
    }

    this.titolRuta.set(ruta.snapshot.title ?? '');
  }
}
