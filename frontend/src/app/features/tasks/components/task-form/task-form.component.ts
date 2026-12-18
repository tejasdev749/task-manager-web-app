import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../../core/services/task.service';
@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {

  constructor(private taskService: TaskService) {}


  ngOnInit(): void {
  }
  taskTitle = '';


  addTask() {
    if (!this.taskTitle.trim()) return;

    this.taskService.addTask(this.taskTitle);
    this.taskTitle = '';
  }
}
