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
  private _extSelected = signal('')
  readonly users = this._users.asReadonly()
  readonly search = this._search.asReadonly()
  readonly extSelected = this._extSelected.asReadonly()
  usersFiltered = computed(() => {
    return this.users().filter(user => {
      return user.name.includes(this.search()) && user.email.endsWith(this.extSelected())
    })
  })

  setSearch(val: string, ext: string) {
    this._search.set(val)
    this._extSelected.set(ext)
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
