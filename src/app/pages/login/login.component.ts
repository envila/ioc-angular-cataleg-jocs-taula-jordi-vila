
import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  public missatgeError = signal('');

  // Formulari reactiu d'inici de sessió.
  public formulari = this.fb.nonNullable.group({
    usuari: ['', Validators.required],
    contrasenya: ['', Validators.required]
  });

  // Valida les credencials i inicia la sessió.
  iniciarSessio(): void {
    this.missatgeError.set('');

    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const { usuari, contrasenya } =
      this.formulari.getRawValue();

    const autenticat = this.authService.iniciarSessio(
      usuari,
      contrasenya
    );

    if (!autenticat) {
      this.missatgeError.set(
        'El nom d’usuari o la contrasenya són incorrectes.'
      );
      return;
    }

    // Recupera la ruta sol·licitada abans de l'autenticació.
    const returnUrl =
      this.ruta.snapshot.queryParamMap.get('returnUrl');

    // Només permet redireccions internes.
    const destinacio =
      returnUrl &&
      returnUrl.startsWith('/') &&
      !returnUrl.startsWith('//')
        ? returnUrl
        : '/preferits';

    this.router.navigateByUrl(destinacio);
  }
}
