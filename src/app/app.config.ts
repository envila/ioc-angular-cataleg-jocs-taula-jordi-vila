
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideHttpClient } from '@angular/common/http';

import {
  provideRouter,
  withPreloading,
  PreloadAllModules
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // Configura el router amb precàrrega de les rutes lazy.
    provideRouter(
      routes,
      withPreloading(PreloadAllModules)
    ),

    provideHttpClient()
  ]
};
