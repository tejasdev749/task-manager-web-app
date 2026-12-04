import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Task } from "./models/task.model";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class TaskService {
  constructor() {}
  private tasksSubject = new BehaviorSubject<Task[]>([
    { id: 1, title: "Learn Angular", completed: false },
    { id: 2, title: "Understand RxJS", completed: true },
    { id: 3, title: "Build a POC", completed: false },
  ]);

  tasks$ = this.tasksSubject.asObservable();

  addTask(title: string) {
    const tasks = this.tasksSubject.value;

    this.tasksSubject.next([
      ...tasks,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);
  }

  toggleTask(id: number) {
    const updatedTasks = this.tasksSubject.value.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    this.tasksSubject.next(updatedTasks);
  }

  deleteTask(id: number) {
    this.tasksSubject.next(
      this.tasksSubject.value.filter((task) => task.id !== id)
    );
  }

  viewTask(id: number) {
    return this.tasksSubject.pipe(
      map((items) => items.find((task) => task.id === id))
    );
  }
}
