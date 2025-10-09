import { AsyncSubject, BehaviorSubject, map, Observable, ReplaySubject, share, shareReplay, Subject } from "rxjs"

const ob$ = new Observable((subscriber) => {
    subscriber.next(Math.random())
}).pipe(
    shareReplay()
)

ob$.subscribe(console.log)