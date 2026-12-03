
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'dashboard',
    loadChildren: () =>
      import('dashboard/Routes').then(m => m.DASHBOARD_ROUTES)
  },
/*
  {
    path: 'reservas',
    loadChildren: () =>
      import('reservas/Routes').then(m => m.RESERVAS_ROUTES)
  },

  {
    path: 'eventos',
    loadChildren: () =>
      import('eventos/Routes').then(m => m.EVENTOS_ROUTES)
  },*/

  {
    path: 'mantenimiento',
    loadChildren: () =>
      import('mantenimiento/Routes').then(m => m.MANTENIMIENTO_ROUTES)
  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];
