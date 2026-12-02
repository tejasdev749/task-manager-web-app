import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../../core/services/task.service';
@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks$ = this.taskService.tasks$;

  constructor(public taskService: TaskService) {}

  ngOnInit(): void {
  }
  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }
}
