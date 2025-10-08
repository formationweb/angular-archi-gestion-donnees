import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, TitleStrategy } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { UserService } from './users/user.service';
import { API_URL } from './app.tokens';
import { GoogleAnalytics } from './analytics/google';
import { Analytics, LogAnalytics } from './analytics/abstract';
import { Location } from '@angular/common';
import { HttpStorage, MemoryStorage, provideStorage, STORAGE_TOKEN } from './storage';
import { environment } from '../environments/environment';
import { timer } from 'rxjs';
import { CustomTitleStrategy } from './core/title.stategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStorage({
      isProd: environment.isProd
    }),
    // provideAppInitializer(() => {
    //   return timer(1000)
    // }),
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
    },
    {
      provide: TitleStrategy,
      useClass: CustomTitleStrategy
    }
  ]
};
