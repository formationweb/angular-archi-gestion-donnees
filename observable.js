import { AsyncSubject, BehaviorSubject, interval, map, mergeMap, Observable, of, ReplaySubject, share, shareReplay, Subject, switchMap, timer } from "rxjs"

const ob$1 = interval(1000)
const ob$2 = interval(500).pipe(map(() => Math.random()))

// let subscription

// ob$1.subscribe((step) => {
//     if (subscription) {
//         subscription.unsubscribe()
//     }
//     subscription = ob$2.subscribe((nb) => {
//         console.log(`Valeur ${nb} du flux ${step}`)
//     })
// })

ob$1.pipe(
    switchMap((step) => {
        console.log('etape', step)
        return ob$2
    })
).subscribe((nb) => {
    console.log(nb)
})