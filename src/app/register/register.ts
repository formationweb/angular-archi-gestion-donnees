import { Component, inject, Injector, runInInjectionContext } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { emailExistsValidator } from '../validators/email-exists';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private injector = inject(Injector)

  // propEmail = new FormControl('', [], [
  //   control => runInInjectionContext(this.injector, () => emailExistsValidator(control))
  // ])

  propEmail = new FormControl('', [], [
    emailExistsValidator()
  ])
}