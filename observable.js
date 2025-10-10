import { AsyncSubject, BehaviorSubject, combineLatest, delay, forkJoin, interval, map, merge, mergeMap, Observable, of, ReplaySubject, share, shareReplay, Subject, switchMap, take, timer, withLatestFrom } from "rxjs"

const fast$ = interval(1000)
const slow$ = interval(2000)

click$.pipe(withLatestFrom(count$)).subscribe((array) => {
    console.log(array)
})