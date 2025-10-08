import { InjectionToken, makeEnvironmentProviders } from '@angular/core'
import { IStorage } from './storage'
import { HttpStorage } from './httpstorage'
import { MemoryStorage } from './memory'

export * from './httpstorage'
export * from './localstorage'
export * from './memory'
export * from './storage'

export const STORAGE_TOKEN = new InjectionToken<IStorage>('STORAGE_TOKEN')

interface StorageOptions {
    isProd: boolean
}

export function provideStorage(options: StorageOptions) {
    return makeEnvironmentProviders([
        {
            provide: STORAGE_TOKEN,
            useFactory() {
               if (options.isProd) {
                return new HttpStorage()
               }
               return new MemoryStorage()
            }
          }
    ])
}