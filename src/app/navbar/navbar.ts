import { Component, computed, effect, inject, input, Input, linkedSignal, OnChanges, OnInit, signal, SimpleChanges, untracked } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../users/user.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule],
  template: `
    <h1>{{ titleUppercase() }}</h1>
    <input type="text" [(ngModel)]="search">
    <select [(ngModel)]="extSelected">
      @for (ext of extensions() ; track ext) {
        <option>{{ ext }}</option>
      }
    </select>
  `
})
export class Navbar {
  private userService = inject(UserService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  title = input.required<string>()
  titleUppercase = computed(() => this.title()?.toUpperCase())

  extensions = signal(['tv', 'biz', 'net'])

  qp = toSignal(this.route.queryParamMap.pipe(
      map((queryParams) => {
          return {
              query: queryParams?.get('q'),
              ext: queryParams?.get('ext')
          }
      })
  ))

  search = linkedSignal(() => this.qp()?.query ?? '')
  extSelected = linkedSignal(() => this.qp()?.ext ?? '')

  constructor() {
    effect(() => {
      // const search = untracked(this.search)
      // if (search) {
      //   this.search.set('aa')
      // }
    })
    effect(() => {
      this.userService.setSearch(this.search(), this.extSelected())
    })
    effect(() => {
       this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          q: this.search(),
          ext: this.extSelected()
        },
        replaceUrl: true
       })
    })
  }
}
