import { Routes } from '@angular/router';
import { Home } from './shared/presentation/views/home/home';

const baseTitle = 'HIGN Nursing'

const nursingRoutes = () =>
  import('./nursing/presentation/nursing.routes').then(m => m.nursingRoutes);

const pageNotFound = () =>
  import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);


export const routes: Routes = [
  {
    path: 'home',
    component: Home,
    title: `${baseTitle} - Home`,
  },
  {
    path: 'nursing',
    loadChildren: nursingRoutes
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: pageNotFound,
    title: `${baseTitle} - Page Not Found`,
  }

];
