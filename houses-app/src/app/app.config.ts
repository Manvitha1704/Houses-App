// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { authInterceptor } from './core/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // enable fetch + attach function-style interceptor
    provideHttpClient(
      withFetch(),                      // enables fetch-based backend for HttpClient
      withInterceptors([authInterceptor])
    )
  ]
};
