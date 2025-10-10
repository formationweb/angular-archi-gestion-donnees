import { signal, computed, effect } from '@signe/reactive'



let age = signal(42)
let nom = signal('ana')
let isMinor = computed(() => age() < 18)

effect(() => {
    console.log(isMinor())
})

effect(() => {
    console.log(nom())
})

age.set(15)
nom.set('ben')