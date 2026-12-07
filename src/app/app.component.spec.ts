
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('hauria de crear l’aplicació', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('hauria de mostrar el títol del catàleg', async () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Catàleg de jocs de taula');
  });

  it('hauria de mostrar quatre enllaços de navegació', async () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const enllacos = compiled.querySelectorAll('.menu-principal a');

    expect(enllacos.length).toBe(4);
  });

  it('hauria de contenir les rutes principals', async () => {
    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('a[href="/cataleg"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/historial"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/preferits"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/login"]')).toBeTruthy();
  });
});
