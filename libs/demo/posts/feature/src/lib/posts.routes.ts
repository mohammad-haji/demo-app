import { Routes } from '@angular/router';
import { PostsFeatureComponent } from './posts-feature';

export const postsFeatureRoutes: Routes = [
  {
    path: '',
    component: PostsFeatureComponent,
    children:[
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
      },
      {
        path: 'list',
        loadComponent: () => import('./posts-list/posts-list.component').then(cp=>cp.PostsListComponent),
      },
      {
        path: ':postId/details',
        loadComponent: ()=> import('./posts-detail-page/posts-detail.component').then(cp=>cp.PostsDetailComponent),
      },
      {
        path: 'add',
        loadComponent: ()=> import('./posts-add-page/posts-add.component').then(cp=>cp.PostsAddFormComponent),
      }
    ]
  }
];

