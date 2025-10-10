import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Users } from './users/users';
import { UserEdit } from './user-edit/user-edit';

export const routes: Routes = [
  {
    path: '',
    component: Users,
    title: 'Utilisateur'
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'user/:id',
    component: UserEdit
  }
];
