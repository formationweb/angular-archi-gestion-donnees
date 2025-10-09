import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from "./users/users";
import { APP_VERSION } from './app.tokens';
import { Color } from './color/color';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Users, Color, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myapp');
  private version = inject(APP_VERSION)
  color = ''

  constructor() {
    console.log(this.version)
  }
}
