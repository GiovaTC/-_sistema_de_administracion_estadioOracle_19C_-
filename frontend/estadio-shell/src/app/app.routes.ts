
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'dashboard',
    loadChildren: () =>
      import('dashboard/Module').then(m => m.RemoteEntryModule)
  },

  {
    path: 'reservas',
    loadChildren: () =>
      import('reservas/Module').then(m => m.RemoteEntryModule)
  },

  {
    path: 'eventos',
    loadChildren: () =>
      import('eventos/Module').then(m => m.RemoteEntryModule)
  },

  {
    path: 'mantenimiento',
    loadChildren: () =>
      import('mantenimiento/Module').then(m => m.RemoteEntryModule)
  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  }

];
