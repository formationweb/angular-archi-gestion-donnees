import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { UserService } from './users/user.service';
import { API_URL, APP_VERSION } from './app.tokens';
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
    provideRouter(routes, withComponentInputBinding()),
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
    },
    {
      provide: APP_VERSION,
      useValue: '1.0.0',
      multi: true
    },
    {
      provide: APP_VERSION,
      useValue: '2.0.0',
      multi: true
    }
  ]
};
