import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskPage } from './task-page/task-page';
import { TaskEdit } from './task-edit/task-edit';

const routes: Routes = [
  {
    path:'',
    component: TaskPage
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskRoutingModule { }
