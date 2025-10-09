import { AsyncSubject, BehaviorSubject, combineLatest, delay, forkJoin, interval, map, mergeMap, Observable, of, ReplaySubject, share, shareReplay, Subject, switchMap, take, timer } from "rxjs"

const ob$1 = interval(1000).pipe(take(1))
const ob$2 = of(1, 2)

forkJoin([ ob$1, ob$2 ]).subscribe(console.log)