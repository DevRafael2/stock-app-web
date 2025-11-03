import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/infraestructure/interceptors/auth.interceptor';
import { alertInterceptor } from './core/infraestructure/interceptors/alert.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      [...routes],
      withViewTransitions({
        skipInitialTransition: true
      })
    ),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, alertInterceptor])
    )
  ]
};
