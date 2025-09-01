import { Routes } from '@angular/router';
import { DefaultLayerComponent } from './containers/default-layer-component/default-layer-component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'app/task',
    pathMatch: 'full',
  },
  {
    path: '',
    component: DefaultLayerComponent,
    children: [
      {
        path:'app',
        loadChildren: () => import('./app/app-module').then(m => m.AppModule)
      },
    ]
  }
];
