import { Routes } from '@angular/router';

// loadComponent = lazy loading: each page's code is downloaded only when first visited.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', title: 'Dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard) },
  { path: 'applications', title: 'Applications', loadComponent: () => import('./pages/application-list/application-list').then((m) => m.ApplicationList) },
  { path: 'applications/new', title: 'Add application', loadComponent: () => import('./pages/application-form/application-form').then((m) => m.ApplicationForm) },
  { path: 'applications/:id/edit', title: 'Edit application', loadComponent: () => import('./pages/application-form/application-form').then((m) => m.ApplicationForm) },
  { path: '**', redirectTo: 'dashboard' },
];
