// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/houses', pathMatch: 'full' },

  // create / edit routes FIRST (more specific)
  {
    path: 'houses/new',
    loadComponent: () =>
      import('./features/houses/house-edit/house-edit').then(m => m.HouseEdit)
  },
  {
    path: 'houses/:id/edit',
    loadComponent: () =>
      import('./features/houses/house-edit/house-edit').then(m => m.HouseEdit)
  },

  {
    path: 'houses',
    loadComponent: () =>
      import('./features/houses/house-list/house-list').then(m => m.HouseList)
  },
  {
    path: 'houses/:id',
    loadComponent: () =>
      import('./features/houses/house-detail/house-detail').then(m => m.HouseDetail)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login)
  },

  { path: '**', redirectTo: '/houses' }
];
