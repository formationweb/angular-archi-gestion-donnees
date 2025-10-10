import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Users } from "./users/users";
import { APP_VERSION } from './app.tokens';
import { Color } from './color/color';
import { FormsModule } from '@angular/forms';
import { Buttons } from "./buttons/buttons";
import { Video } from "./video/video";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Users, Color, FormsModule, Buttons, Video, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
     <router-outlet />

    <!-- <app-color [(ngModel)]="color" />

    {{ color }} -->

    <!-- <app-buttons /> -->

    <!-- <app-video /> -->

    
  `,
  styleUrl: './app.css'
})
export class App {
  private detectorRef = inject(ChangeDetectorRef)
  private version = inject(APP_VERSION)
  color = ''

  
}
