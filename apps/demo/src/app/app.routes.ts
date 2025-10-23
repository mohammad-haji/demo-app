import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: 'posts',
    pathMatch: 'full',
  },
  {
    path: 'posts',
    loadChildren: () => import('@demo/posts-feature').then((m) => m.postsFeatureRoutes),
  },
  {
    path: '**',
    redirectTo: 'posts',
  },
];
