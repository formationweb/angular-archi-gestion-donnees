import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject, catchError, combineLatest, interval, map, mergeMap, Observable, switchMap, tap } from 'rxjs';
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
  private _users = signal<User[]>([])
  private _search = signal('')
  readonly users = this._users.asReadonly()
  readonly search = this._search.asReadonly()
  usersFiltered = computed(() => {
    return this.users().filter(user => user.name.includes(this.search()))
  })

  setSearch(val: string) {
    this._search.set(val)
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url).pipe(
      tap((users) => {
        this._users.set(users)
      }),
      catchError((err) => {

        throw err
      })
    )
  }
  
  getUser(id: string) {
    return this.http.get<User>(this.url + '/' + id)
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
            this._users.set([
              ...this._users(),
              user
            ])
        })
      )
  }
}
