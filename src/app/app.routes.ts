import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'flights' },

  {
    path: 'flights',
    loadChildren: () =>
      import('./features/flights/flights.routes').then((m) => m.flightsRoutes),
  },

  {
    path: 'bookings',
    loadChildren: () =>
      import('./features/bookings/bookings.routes').then((m) => m.bookingsRoutes),
  },

  { path: '**', loadComponent: () => import('./shared/pages/not-found.component').then(m => m.NotFoundComponent) },
];
