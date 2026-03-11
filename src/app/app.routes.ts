import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'breeds',
    pathMatch: 'full',
  },
  {
    path: 'breeds',
    loadChildren: () =>
      import('./features/breeds/breeds.routes').then((m) => m.BREEDS_ROUTES),
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/profile/profile.routes').then((m) => m.PROFILE_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'breeds',
  },
];
