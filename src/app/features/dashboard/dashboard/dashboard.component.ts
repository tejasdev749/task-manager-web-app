import { Component } from '@angular/core';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  tasks$ = this.taskService.tasks$;

  constructor(private taskService: TaskService) {}
}
