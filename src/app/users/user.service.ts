import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, interval, map, mergeMap, Observable, switchMap, tap } from 'rxjs';
import { API_URL } from '../app.tokens';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: any;
  phone: string;
  website: string;
  company: any;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private url = inject(API_URL) + '/users'
  private _users$ = new BehaviorSubject<User[]>([])
  private _search$ = new BehaviorSubject<string>('')
  users$ = this._users$.asObservable()
  search$ = this._search$.asObservable()
  usersFiltered$: Observable<User[]> = combineLatest([ this.users$, this.search$ ]).pipe(
    map(([ users, str ]) => {
      return users.filter(user => user.name.includes(str))
    })
  )

  setSearch(val: string) {
    this._search$.next(val)
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url).pipe(
      tap((users) => {
        this._users$.next(users)
      }),
    )
  }

  draft() {
    return interval(1000).pipe(
      switchMap(() => {
        return this.http.get<User[]>(this.url)
      })
    )
  }

  createUser(payload: { email: string }): Observable<User> {
      return this.http.post<User>(this.url, payload).pipe(
        tap((user) => {
            this._users$.next([
              ...this._users$.value,
              user
            ])
        })
      )
  }
}
