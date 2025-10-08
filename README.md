currentInjector = injector global 
créer le composant
currentInjector = null

```ts
function inject(token) {
    return currentInjector.get(token)
}

function runInInjectionContext(injector, fn) {
    currentInjector = injector
    fn()
    currentInjector = null
}
```