import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { UserService } from './users/user.service';
import { API_URL } from './app.tokens';
import { GoogleAnalytics } from './analytics/google';
import { Analytics, LogAnalytics } from './analytics/abstract';
import { Location } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: UserService,
      useClass: UserService
    },
    {
      provide: API_URL,
      useValue: 'https://jsonplaceholder.typicode.com'
    },
    {
      provide: Analytics,
      useFactory() {
          const location = inject(Location)
          if (location.path() == '/register') {
            return new GoogleAnalytics()
          }
          return new LogAnalytics()
      }
    }
  ]
};
