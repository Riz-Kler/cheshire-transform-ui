import { Routes } from '@angular/router';

export const flightsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/flights-search.page').then((m) => m.FlightsSearchPage),
  },
];
