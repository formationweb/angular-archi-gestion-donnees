import { httpResource } from '@angular/common/http';
import { Component, computed, effect, inject, input, model, numberAttribute, output, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { User, UserService } from '../users/user.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { Users } from '../users/users';

@Component({
  selector: 'app-user-edit',
  imports: [FormsModule],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css'
})
export class UserEdit {
  private userService = inject(UserService)
  id = input.required<string>()

  name = model('')

  onEdit = output()

  user = rxResource({
    params: () => ({
      id: this.id()
    }),
    stream: ({ params }) => {
      return this.userService.getUser(params.id)
    },
    defaultValue: {} as User
  })

  // user = httpResource<User>(() => 'https://jsonplaceholder.typicode.com/users/' + this.id())

  loading = computed(() => this.user.isLoading())

  edit() {
    this.onEdit.emit()
  }
}
