import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app-component';

const routes: Routes = [
  {
    path:'',
    component: AppComponent,
    children: [
      {
        path:'task',
        loadChildren: () => import('./task/task-module').then(m => m.TaskModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
