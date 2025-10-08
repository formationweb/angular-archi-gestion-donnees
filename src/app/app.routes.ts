import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Users } from './users/users';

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
];
