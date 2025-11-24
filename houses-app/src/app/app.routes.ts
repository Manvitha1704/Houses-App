// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/houses', pathMatch: 'full' },

  // note: exact path to the file including folder + filename (no .ts extension)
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

  // fallback
  { path: '**', redirectTo: '/houses' }
];
