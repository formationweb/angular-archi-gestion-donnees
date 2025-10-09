import { InjectionToken } from "@angular/core";

export const API_URL = new InjectionToken<string>('API_URL', {
    providedIn: 'root',
    factory: () => {
        return 'https://jsonplaceholder.typicode.com'
    }
})

export const APP_VERSION = new InjectionToken('VERSION')