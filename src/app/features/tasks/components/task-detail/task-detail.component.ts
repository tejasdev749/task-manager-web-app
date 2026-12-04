import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TaskService } from "../../../../core/services/task.service";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

@Component({
  selector: "app-task-detail",
  templateUrl: "./task-detail.component.html",
  styleUrls: ["./task-detail.component.css"],
})
export class TaskDetailComponent implements OnInit {
  tasks$ = this.taskService.tasks$;
  constructor(public taskService: TaskService, private route: ActivatedRoute) {}
  task;
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.taskService.viewTask(id).subscribe((task) => {
      this.task = task;
    });
  }
}
