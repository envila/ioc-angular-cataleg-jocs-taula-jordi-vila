
# Catàleg de jocs de taula

**Autor:** Jordi Vila Alonso

## Descripció del projecte

Aplicació web desenvolupada amb Angular per consultar i organitzar un catàleg de jocs de taula.

Permet visualitzar jocs, consultar-ne les característiques, seleccionar-ne un per veure'n el detall i cercar-los per nom, descripció i categoria.

El projecte utilitza components standalone, formularis reactius, serveis HTTP, RxJS i una API REST local amb JSON Server.

També incorpora navegació entre pàgines, rutes parametritzades, autenticació simulada, protecció de rutes, càrrega diferida i tècniques d'optimització del rendiment.

## Tecnologies i versions

- Node.js: 24.21.0
- npm: 11.19.0
- Angular: 22.2.3
- Angular CLI: 22.2.5
- Angular CDK: 22.3.2
- TypeScript: 6.0.3
- Git: 2.56.0.windows.2
- JSON Server
- RxJS
- SCSS
- Vitest

## Instal·lació

Cal tenir instal·lats Node.js i npm.

Des de la carpeta del projecte:

```bash
npm install
```

## Execució de l'aplicació

L'aplicació necessita dos servidors en funcionament.

### 1. Iniciar l'API local

En un primer terminal:

```bash
npm run api
```

JSON Server utilitza el fitxer `db.json` i publica les dades a:

http://localhost:3000/jocs

### 2. Iniciar Angular

En un segon terminal:

```bash
npm start
```

També es pot executar mitjançant:

```bash
npx ng serve
```

L'aplicació estarà disponible a:

http://localhost:4200/

Cal mantenir els dos servidors actius per consultar les dades de l'API.

## Estructura del projecte

- `db.json`: base de dades local amb 12 jocs de taula.
- `src/app/config/api.config.ts`: URL centralitzada de l'API.
- `src/app/models/`: models de dades interns i externs.
- `src/app/adapters/`: adaptació de les dades de l'API.
- `src/app/services/`: serveis HTTP i autenticació.
- `src/app/components/`: components reutilitzables.
- `src/app/pages/`: pàgines principals de l'aplicació.
- `src/app/features/cataleg/`: configuració de les rutes de la secció del catàleg.
- `src/app/guards/`: protecció de rutes.
- `src/app/app.routes.ts`: configuració principal de les rutes.
- `src/app/app.config.ts`: configuració global de l'aplicació.
- `docs/models.md`: correspondència entre els models i explicació de l'adaptador.
- `docs/navegacio.md`: arquitectura, navegació i decisions tècniques.
- `evidencies/`: captures de les comprovacions realitzades.

## Funcionalitats implementades

### Components i catàleg

- Catàleg inicial amb 12 jocs de taula.
- Components standalone i comunicació amb `@Input` i `@Output`.
- Selecció d'un joc i visualització del detall.
- Comptador dinàmic de resultats.
- Format de dates i números mitjançant pipes.
- Disseny adaptable i elements d'accessibilitat.

### API i serveis

- API REST local amb JSON Server.
- Configuració centralitzada de la URL de l'API.
- Servei Angular amb `HttpClient`.
- Consulta de jocs mitjançant GET.
- Consulta individual d'un joc mitjançant el seu identificador.
- Creació de jocs mitjançant POST.
- Separació entre el model extern i el model intern.
- Adaptació de les dades rebudes de l'API.
- Gestió dels estats de càrrega i error.
- Botó per reintentar la darrera consulta.
- Gestió de cerques amb RxJS, `debounceTime` i `switchMap`.

### Formulari reactiu

- Cerca per nom i descripció.
- Filtratge per categoria.
- Validació síncrona de camp obligatori i longitud mínima.
- Validació asíncrona de l'existència de resultats a l'API.
- Missatges de validació visibles.
- Opció per reiniciar els filtres.
- Historial de fins a 10 cerques vàlides amb `localStorage`.
- Prevenció de duplicats consecutius.
- Recuperació de cerques anteriors.
- Gestió d'errors de lectura i escriptura de l'historial.

### Navegació i rutes (EAC4)

- Configuració del router amb `provideRouter`.
- Menú principal amb quatre destinacions.
- Indicació visual de la ruta activa amb `RouterLinkActive`.
- Molles de pa dinàmiques.
- Visualització del contingut mitjançant `RouterOutlet`.
- Rutes parametritzades amb identificadors de jocs.
- Recuperació dels paràmetres amb `ActivatedRoute`.
- Navegació programàtica mitjançant `Router`.
- Conservació dels filtres de cerca amb `queryParams`.
- Selecció de pestanyes del detall mitjançant `queryParams`.
- Redirecció de les rutes inexistents al catàleg.

## Mapa de rutes

| Ruta | Component o secció | Tipus |
| --- | --- | --- |
| `/` | Catàleg | Redirecció |
| `/cataleg` | Cataleg | Lazy loading |
| `/jocs/:id` | DetallJoc | Parametritzada i lazy |
| `/historial` | Historial | Lazy loading |
| `/preferits` | Preferits | Protegida i lazy |
| `/login` | Login | Lazy loading |
| `**` | Catàleg | Wildcard i redirecció |

### Exemples de navegació

Consulta del detall del joc Catan:

http://localhost:4200/jocs/1

Consulta de la fitxa tècnica:

http://localhost:4200/jocs/1?tab=fitxa

Cerca de jocs per nom:

http://localhost:4200/cataleg?text=catan

Els criteris de cerca es poden conservar durant la navegació entre el catàleg i el detall.

## Autenticació i protecció de rutes

L'aplicació incorpora un servei d'autenticació simulada mitjançant signals.

La ruta `/preferits` està protegida amb un guard funcional de tipus `CanActivateFn`.

Quan un usuari no autenticat intenta accedir a aquesta ruta, és redirigit a `/login` amb el paràmetre `returnUrl`.

Després d'introduir les credencials correctes, l'usuari torna a la ruta sol·licitada inicialment.

### Credencials de demostració

- Usuari: `jordi`
- Contrasenya: `ioc2026`

El sistema permet mostrar errors de credencials incorrectes i tancar la sessió.

L'autenticació és exclusivament educativa i no representa un sistema de seguretat real. L'estat de la sessió es conserva en memòria i es perd quan es recarrega completament l'aplicació.

Les pàgines d'historial i preferits són seccions bàsiques de demostració de la navegació. L'historial funcional de cerques es troba al formulari del catàleg.

## Lazy loading i arquitectura

Les pàgines de l'aplicació es carreguen mitjançant `loadComponent`.

La secció del catàleg disposa d'un fitxer de rutes independent:

`src/app/features/cataleg/cataleg.routes.ts`

Aquest fitxer es carrega mitjançant `loadChildren` des de la configuració principal del router.

S'ha configurat l'estratègia `PreloadAllModules` mitjançant `withPreloading` al fitxer `app.config.ts`.

Aquesta estratègia permet precarregar les rutes lazy en segon pla després de la navegació inicial.

La documentació detallada de l'arquitectura es troba a `docs/navegacio.md`.

## Optimització del rendiment (EAC4)

### ChangeDetectionStrategy.OnPush

S'ha configurat explícitament l'estratègia `OnPush` als components següents:

- `LlistaJocs`
- `TargetaJoc`
- `FitxaTecnica`

El component del catàleg genera noves referències dels arrays quan s'actualitzen els resultats de cerca.

Aquesta gestió de les dades és compatible amb l'estratègia OnPush.

### Angular CDK Virtual Scroll

S'ha incorporat el mòdul `ScrollingModule` d'Angular CDK al component `LlistaJocs`.

La llista utilitza:

- `cdk-virtual-scroll-viewport`.
- Directiva `cdkVirtualFor`.
- Identificació dels elements mitjançant `trackBy`.
- Alçada fixa de 260 píxels per element.
- Àrea visible de 520 píxels.
- Marges de renderització de 260 i 520 píxels.

La virtualització permet renderitzar els elements visibles i un marge addicional, en lloc de mantenir tots els elements del catàleg renderitzats simultàniament.

Les descripcions llargues es limiten visualment a tres línies a les targetes. La descripció completa continua disponible al detall del joc.

### Càrrega diferida amb @defer

S'ha creat el component standalone `FitxaTecnica` per separar les característiques tècniques del joc de la informació principal.

El component es carrega mitjançant el bloc:

```html
@defer (when pestanya() === 'fitxa') {
  <app-fitxa-tecnica [joc]="jocActual" />
}
```

També s'han implementat els blocs `@placeholder`, `@loading` i `@error`.

La fitxa tècnica es carrega quan l'usuari selecciona la pestanya corresponent o hi accedeix directament mitjançant el paràmetre `tab=fitxa`.

La compilació de producció genera un chunk independent per a aquest component.

## Proves i compilació

Per executar les proves automatitzades:

```bash
npm test -- --watch=false
```

Per generar la compilació de producció:

```bash
npm run build
```

### Resultats de les proves automatitzades

Comprovació final del 8 de desembre de 2026:

- Fitxers de proves superats: 5 de 5.
- Proves automatitzades superades: 8 de 8.
- Durada de les proves: 3,58 segons.

També s'han superat 14 comprovacions funcionals manuals relacionades amb la virtualització del catàleg i la càrrega diferida de la fitxa tècnica.

### Resultats de la compilació de producció

Compilació realitzada el 8 de desembre de 2026:

| Indicador | Resultat |
| --- | --- |
| Compilació | Correcta |
| Mida inicial | 309,39 kB |
| Transferència inicial estimada | 86,15 kB |
| Nombre de lazy chunks | 9 |
| Chunk del catàleg | 41,89 kB |
| Chunk del detall | 5,58 kB |
| Chunk de la fitxa tècnica | 1,18 kB |
| Transferència estimada de la fitxa tècnica | 594 bytes |
| Temps de compilació | 7,396 segons |

La incorporació d'Angular CDK i dels mecanismes de càrrega diferida ha incrementat la mida inicial respecte a la compilació de l'exercici 4.

No obstant això, la virtualització limita els elements renderitzats simultàniament i la càrrega diferida permet separar el contingut secundari en chunks independents.

L'objectiu d'aquestes tècniques és millorar l'escalabilitat i la gestió dels recursos de l'aplicació. No s'han realitzat mesures específiques de rendiment en temps d'execució.

## Branques de treball

- `ra1-setup`: configuració inicial del projecte (EAC1).
- `ra2-components`: components i funcionalitats de l'EAC2.
- `ra3-serveis`: serveis HTTP, API local i formularis reactius de l'EAC3.
- `ra4-navegacio`: navegació, arquitectura i optimització de l'EAC4.

## Repositori

https://github.com/envila/ioc-angular-cataleg-jocs-taula-jordi-vila

## Branca de lliurament EAC4

https://github.com/envila/ioc-angular-cataleg-jocs-taula-jordi-vila/tree/ra4-navegacio
