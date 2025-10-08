import { Component, inject, Injector, runInInjectionContext } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { emailExistsValidator } from '../validators/email-exists';
import { Analytics } from '../analytics/abstract';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private injector = inject(Injector)
  private analytics = inject(Analytics)
  
  // propEmail = new FormControl('', [], [
  //   control => runInInjectionContext(this.injector, () => emailExistsValidator(control))
  // ])

  propEmail = new FormControl('', [], [
    emailExistsValidator()
  ])

  form = new FormGroup({
    email: this.propEmail
  })

  register() {
    this.analytics.track('button_register')
  }
}