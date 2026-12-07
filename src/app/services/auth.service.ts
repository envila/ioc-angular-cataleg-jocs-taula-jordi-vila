
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly usuariDemo = 'jordi';
  private readonly contrasenyaDemo = 'ioc2026';

  // Estat intern de l'autenticació.
  private readonly estatAutenticacio = signal(false);

  // Permet consultar l'estat sense modificar-lo directament.
  public readonly autenticat = this.estatAutenticacio.asReadonly();

  // Comprova les credencials de demostració.
  iniciarSessio(usuari: string, contrasenya: string): boolean {
    const credencialsCorrectes =
      usuari === this.usuariDemo &&
      contrasenya === this.contrasenyaDemo;

    this.estatAutenticacio.set(credencialsCorrectes);

    return credencialsCorrectes;
  }

  // Tanca la sessió de l'usuari.
  tancarSessio(): void {
    this.estatAutenticacio.set(false);
  }
}
