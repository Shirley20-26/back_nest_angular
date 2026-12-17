import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

// Cada módulo (web, auth, admin) se carga cuando se necesita (lazy loading)
export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./web/web.module').then((m) => m.WebModule),
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'admin',
    canActivate: [authGuard], // solo con token válido
    loadChildren: () => import('./admin/admin.module').then((m) => m.AdminModule),
  },
  { path: '**', redirectTo: '' },
];
