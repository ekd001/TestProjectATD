import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header-component/header-component';
import { CardEdit } from './card-edit/card-edit';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HeaderComponent,
    CardEdit
  ],
  exports: [HeaderComponent, CardEdit]
})
export class GeneralModule { }
