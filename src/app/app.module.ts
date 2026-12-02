import { BrowserModule } from '@angular/platform-browser';
import { NgModule, FormsModule, CommonModule } from '@angular/core';

import { AppComponent } from './app.component';
import {TaskListComponent} from './components/task-list/task-list.component'
import {TaskFormComponent} from './components/task-form/task-form.component'


@NgModule({
  declarations: [
    AppComponent,
    TaskFormComponent,
    TaskListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }


