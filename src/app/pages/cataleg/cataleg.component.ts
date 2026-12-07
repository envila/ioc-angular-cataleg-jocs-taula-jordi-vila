
import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  ChangeDetectorRef,
  DestroyRef
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import {
  Subject,
  debounceTime,
  switchMap,
  tap,
  catchError,
  of
} from 'rxjs';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { JocTaula } from '../../models/joc-taula.model';
import { JocsTaulaService } from '../../services/jocs-taula.service';
import { LlistaJocs } from '../../components/llista-jocs/llista-jocs.component';
import { FormulariFiltres } from '../../components/formulari-filtres/formulari-filtres.component';

interface CriterisCerca {
  text: string;
  categoria: string;
}

@Component({
  selector: 'app-cataleg',
  imports: [LlistaJocs, FormulariFiltres],
  templateUrl: './cataleg.component.html',
  styleUrl: './cataleg.component.scss',
})
export class Cataleg implements OnInit, OnDestroy {
  private readonly jocsService = inject(JocsTaulaService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  private readonly cerques$ = new Subject<CriterisCerca>();

  public jocs: JocTaula[] = [];
  public jocsFiltrats: JocTaula[] = [];
  public categories: string[] = [];
  public carregant = false;
  public errorCarrega = '';

  public filtresActuals: CriterisCerca = {
    text: '',
    categoria: ''
  };

  ngOnInit(): void {
    this.configurarCerca();
    this.configurarParametres();
  }

  // Recupera els criteris de cerca des dels queryParams.
  private configurarParametres(): void {
    this.ruta.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((parametres) => {
        this.filtresActuals = {
          text: parametres.get('text') ?? '',
          categoria: parametres.get('categoria') ?? ''
        };

        this.cerques$.next(this.filtresActuals);
        this.cdr.markForCheck();
      });
  }

  // Configura la cerca reactiva i gestiona els errors HTTP.
  private configurarCerca(): void {
    this.cerques$
      .pipe(
        tap(() => {
          this.carregant = true;
          this.errorCarrega = '';
          this.cdr.markForCheck();
        }),
        debounceTime(300),
        switchMap((criteris) =>
          this.jocsService.obtenirJocs().pipe(
            tap((jocs) => {
              this.jocs = jocs;

              this.categories = [
                ...new Set(jocs.map((joc) => joc.categoria))
              ];
            }),
            switchMap((jocs) => {
              if (!criteris.text && !criteris.categoria) {
                return of(jocs);
              }

              return this.jocsService.cercarJocs(
                criteris.text,
                criteris.categoria
              );
            }),
            catchError(() => {
              this.errorCarrega =
                'No s’han pogut carregar els jocs de taula.';
              return of(null);
            })
          )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((jocs) => {
        if (jocs !== null) {
          this.jocsFiltrats = [...jocs];
        }

        this.carregant = false;
        this.cdr.markForCheck();
      });
  }

  // Actualitza els paràmetres de cerca de la URL.
  aplicarFiltres(filtres: CriterisCerca): void {
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: {
        text: filtres.text || null,
        categoria: filtres.categoria || null
      }
    });
  }

  // Repeteix la cerca amb els criteris actuals.
  reintentar(): void {
    this.cerques$.next({ ...this.filtresActuals });
  }

  // Navega al detall i conserva els criteris de cerca.
  seleccionarJoc(joc: JocTaula): void {
    this.router.navigate(['/jocs', joc.id], {
      queryParams: {
        text: this.filtresActuals.text || null,
        categoria: this.filtresActuals.categoria || null
      }
    });
  }

  // Allibera els recursos del component.
  ngOnDestroy(): void {
    this.cerques$.complete();
  }
}
