import { Component, computed, effect, inject, input, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../users/user.service';

@Component({
  selector: 'app-navbar',
  imports: [ReactiveFormsModule],
  template: `
    <h1>{{ titleUppercase() }}</h1>
    <input type="text" [formControl]="search">
  `
})
export class Navbar {
  private userService = inject(UserService)
  title = input.required<string>()
  titleUppercase = computed(() => this.title()?.toUpperCase())

  search = new FormControl()

  constructor() {
    this.search.valueChanges.subscribe((val) => {
      this.userService.setSearch(val)
    })
    effect(() => {
      console.log(this.title())
    })
  }
}
