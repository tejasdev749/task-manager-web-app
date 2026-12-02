import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { TaskCardComponent } from './components/task-card/task-card.component';



@NgModule({
  declarations: [
    HeaderComponent,
    TaskCardComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [ HeaderComponent,
    TaskCardComponent]
})
export class SharedModule { }
