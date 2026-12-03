
import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../app/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  }
];

// Compatibilidad con la configuración principal de Angular
export const routes: Routes = DASHBOARD_ROUTES;
