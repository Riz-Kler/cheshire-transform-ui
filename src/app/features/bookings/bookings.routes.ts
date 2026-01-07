import { Routes } from '@angular/router';

export const bookingsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/bookings.page').then((m) => m.BookingsPage),
  },
];
