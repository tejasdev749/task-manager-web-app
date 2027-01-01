import { Component ,  inject,
  OnInit} from '@angular/core';
import { CityCardComponent } from './component/city-card/city-card.component';
import { StudentCardComponent } from './component/student-card/student-card.component';
import { TeacherCardComponent } from './component/teacher-card/teacher-card.component';
import { HttpClient } from '@angular/common/http';
import { TodoService} from "./data-access/todo.service"
import { Todo} from "./model/todo.model"

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TeacherCardComponent, StudentCardComponent, CityCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private todoService = inject(TodoService);
  appTodos:Todo[] = [];

  ngOnInit(): void {
    this.todoService.getAllTodos().subscribe(todos => {
      this.appTodos = todos
    })
  }

  update(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe(updatedTodo => {
      this.appTodos = this.appTodos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo)
    })
  }
}
