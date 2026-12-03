
import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../app/dashboard.component')
        .then(m => m.EstadioDashboardComponent)
  }
];