import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { TaskCardComponent } from './components/task-card/task-card.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    HeaderComponent,
    TaskCardComponent
  ],
  imports: [
    CommonModule,
    RouterModule 
  ],
  exports: [ HeaderComponent,
    TaskCardComponent]
})
export class SharedModule { }
