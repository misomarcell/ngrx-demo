import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '**',
    loadComponent: () =>
      import('./animal-list.component').then((m) => m.AnimalListComponent),
  },
];
