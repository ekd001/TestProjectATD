import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskRoutingModule } from './task-routing-module';
import { ReactiveFormsModule } from '@angular/forms';
import { GeneralModule } from '../../general/general-module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TaskRoutingModule,
    ReactiveFormsModule,
    GeneralModule
  ]
})
export class TaskModule { }
