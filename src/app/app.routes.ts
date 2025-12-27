import { Routes } from '@angular/router';

export const routes: Routes = [
  // { path: '', redirectTo: 'home', pathMatch: 'full' },
  // { path: 'home', component: Home },
  // { path: 'about', component: About },
  // { path: 'about/:id', component: About },

  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((c) => c.Home),
  },
  {
    path: 'courses',
    loadComponent: () => import('./pages/courses/courses').then((c) => c.Courses),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((c) => c.About),
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then((c) => c.Admin),
  },
];
