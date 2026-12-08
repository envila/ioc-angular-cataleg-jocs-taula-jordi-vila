
import {
  Component,
  inject,
  signal,
  DestroyRef
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { catchError, of, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { JocTaula } from '../../models/joc-taula.model';
import { JocsTaulaService } from '../../services/jocs-taula.service';
import { FitxaTecnica } from '../../components/fitxa-tecnica/fitxa-tecnica.component';

@Component({
  selector: 'app-detall-joc',
  imports: [FitxaTecnica],
  templateUrl: './detall-joc.component.html',
  styleUrl: './detall-joc.component.scss',
})
export class DetallJoc {
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly jocsService = inject(JocsTaulaService);
  private readonly destroyRef = inject(DestroyRef);

  public joc = signal<JocTaula | null>(null);
  public carregant = signal(true);
  public errorCarrega = signal('');
  public pestanya = signal('informacio');

  constructor() {
    this.carregarJoc();
    this.configurarPestanyes();
  }

  // Recupera l'identificador de la ruta i consulta l'API.
  private carregarJoc(): void {
    this.ruta.paramMap
      .pipe(
        tap(() => {
          this.carregant.set(true);
          this.errorCarrega.set('');
          this.joc.set(null);
        }),
        switchMap((parametres) => {
          const id = parametres.get('id');

          if (!id) {
            this.errorCarrega.set('Identificador no vàlid.');
            return of(null);
          }

          return this.jocsService.obtenirJocPerId(id).pipe(
            catchError(() => {
              this.errorCarrega.set(
                'No s’ha pogut trobar o carregar el joc.'
              );

              return of(null);
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((joc) => {
        this.joc.set(joc);
        this.carregant.set(false);
      });
  }

  // Recupera la pestanya seleccionada dels queryParams.
  private configurarPestanyes(): void {
    this.ruta.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((parametres) => {
        const tab = parametres.get('tab');

        this.pestanya.set(
          tab === 'fitxa' ? 'fitxa' : 'informacio'
        );
      });
  }

  // Canvia la pestanya mitjançant navegació programàtica.
  canviarPestanya(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: { tab },
      queryParamsHandling: 'merge'
    });
  }

  // Torna al catàleg i recupera els criteris de cerca.
  tornarCataleg(): void {
    this.router.navigate(['/cataleg'], {
      queryParams: {
        text: this.ruta.snapshot.queryParamMap.get('text'),
        categoria: this.ruta.snapshot.queryParamMap.get('categoria')
      }
    });
  }
}
