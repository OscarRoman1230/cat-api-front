import { Routes } from '@angular/router';

export const BREEDS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    loadComponent: () =>
      import('./breed-list/breed-list.component').then((m) => m.BreedListComponent),
  },
  {
    path: 'table',
    loadComponent: () =>
      import('./breed-table/breed-table.component').then((m) => m.BreedTableComponent),
  },
];
