
# Navegació i arquitectura de l'aplicació – EAC4

**Autor:** Jordi Vila Alonso  
**Projecte:** Catàleg de jocs de taula  
**Branca:** ra4-navegacio

## 1. Arquitectura de l'aplicació

L'aplicació utilitza components standalone d'Angular i una
estructura de carpetes que separa les diferents responsabilitats.

### Estructura de carpetes

```text
src/app/
├── adapters/
│   └── joc-taula.adapter.ts
├── components/
│   ├── etiqueta-categoria/
│   ├── formulari-filtres/
│   ├── llista-jocs/
│   └── targeta-joc/
├── config/
│   └── api.config.ts
├── features/
│   └── cataleg/
│       └── cataleg.routes.ts
├── guards/
│   └── auth.guard.ts
├── models/
├── pages/
│   ├── cataleg/
│   ├── detall-joc/
│   ├── historial/
│   ├── login/
│   └── preferits/
├── services/
│   ├── auth.service.ts
│   └── jocs-taula.service.ts
├── app.component.ts
├── app.component.html
├── app.component.scss
├── app.config.ts
└── app.routes.ts
```

### Responsabilitats

- **adapters:** adaptació de les dades rebudes de l'API.
- **components:** components reutilitzables de la interfície.
- **config:** configuració de la connexió amb l'API.
- **features:** configuració de rutes de seccions funcionals.
- **guards:** control d'accés a les rutes protegides.
- **models:** definició dels tipus i estructures de dades.
- **pages:** components associats a les diferents pàgines.
- **services:** comunicació amb l'API i gestió de l'autenticació.

## 2. Mapa de rutes

| Ruta | Component | Tipus |
| --- | --- | --- |
| / | - | Redirecció a /cataleg |
| /cataleg | Cataleg | Lazy |
| /jocs/:id | DetallJoc | Parametritzada i lazy |
| /historial | Historial | Lazy |
| /preferits | Preferits | Protegida i lazy |
| /login | Login | Lazy |
| ** | - | Redirecció a /cataleg |

La navegació principal utilitza RouterLink, RouterLinkActive
i RouterOutlet. Les molles de pa s'actualitzen dinàmicament
segons el títol de la ruta activa.

## 3. Paràmetres i navegació programàtica

La ruta /jocs/:id permet consultar el detall d'un joc
mitjançant el seu identificador.

Els queryParams permeten conservar els criteris de cerca
i seleccionar les pestanyes del detall.

Exemples:

- /cataleg?text=catan
- /cataleg?text=catan&categoria=Estratègia
- /jocs/1
- /jocs/1?tab=fitxa

S'utilitzen ActivatedRoute i Router per recuperar els
paràmetres i gestionar la navegació programàtica.

## 4. Autenticació i protecció de rutes

La ruta /preferits està protegida mitjançant authGuard,
implementat amb CanActivateFn.

El servei AuthService gestiona l'estat de l'autenticació
mitjançant un signal.

Si l'usuari no està autenticat, es redirigeix a /login
amb el paràmetre returnUrl. Després d'una autenticació
correcta, es recupera la destinació original.

Credencials de demostració:

- Usuari: jordi
- Contrasenya: ioc2026

L'autenticació és simulada i no utilitza un servidor real.
L'estat de la sessió es conserva en memòria i es perd
quan es recarrega completament l'aplicació.

## 5. Càrrega diferida (lazy loading)

S'utilitza loadComponent per carregar els components
associats a les rutes de manera diferida.

La secció del catàleg disposa d'un fitxer de rutes propi:

src/app/features/cataleg/cataleg.routes.ts

Aquest fitxer agrupa les rutes del catàleg i del detall
dels jocs. Es carrega des d'app.routes.ts mitjançant
loadChildren.

S'ha mantingut un path buit a la ruta pare per conservar
les adreces originals de l'aplicació.

Aquesta separació facilita el manteniment i permet ampliar
la secció del catàleg sense modificar les altres seccions.

## 6. Estratègia de precàrrega (preloading)

Al fitxer app.config.ts s'ha configurat:

withPreloading(PreloadAllModules)

Aquesta estratègia permet precarregar els recursos de les
rutes lazy en segon pla després de la navegació inicial.

S'ha escollit aquesta estratègia perquè l'aplicació té
una mida reduïda i un nombre limitat de rutes.

La precàrrega no elimina les restriccions d'accés
establertes pel guard d'autenticació.

## 7. Resultats de la compilació

Compilació realitzada amb:

npx ng build

Resultats de l'exercici 4:

| Indicador | Resultat |
| --- | --- |
| Mida inicial | 290,56 kB |
| Transferència estimada inicial | 79,11 kB |
| Nombre de chunks lazy | 8 |
| cataleg-routes | 254 bytes |
| cataleg-component | 14,64 kB |
| detall-joc-component | 5,43 kB |
| Temps de compilació | 1,874 segons |

La compilació s'ha completat correctament i confirma
la generació de chunks independents per a les rutes
i els components de càrrega diferida.
