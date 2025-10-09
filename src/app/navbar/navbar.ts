import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../users/user.service';

@Component({
  selector: 'app-navbar',
  imports: [ReactiveFormsModule],
  template: `
    <h1>Navbar</h1>
    <input type="text" [formControl]="search">
  `
})
export class Navbar {
  private userService = inject(UserService)

  search = new FormControl()

  constructor() {
    this.search.valueChanges.subscribe((val) => {
      this.userService.setSearch(val)
    })
  }
}
