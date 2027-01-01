import { Injectable,inject } from '@angular/core';
import { Todo } from "../model/todo.model"
import { HttpClient } from '@angular/common/http';
import { randText } from '@ngneat/falso';
import {Observable} from "rxjs"
@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todoUrl = 'https://jsonplaceholder.typicode.com/todos';
  private http = inject(HttpClient);

  constructor() { }

  getAllTodos():Observable<Todo[]>{
    return this.http
      .get<Todo[]>(this.todoUrl)
  }

  updateTodo(todo: Todo):Observable<Todo>{
    return this.http
      .put<Todo>(
        `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
        JSON.stringify({
          todo: todo.id,
          title: randText(),
          completed: todo.completed,
          userId: todo.userId,
        }),
        {
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        },
      )
  }
}
