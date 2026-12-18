import { Component, OnInit } from "@angular/core";
import { TaskService } from "../../../../core/services/task.service";
import { UserService, User } from "../../../../core/services/user.service";

@Component({
  selector: "app-task-list",
  templateUrl: "./task-list.component.html",
  styleUrls: ["./task-list.component.css"],
})
export class TaskListComponent implements OnInit {
  tasks$ = this.taskService.tasks$;
  isUnchanged = true;
  imgUrl = "https://picsum.photos/200/300";
  isSpecial = true;
  isDelete = false;
  users: User[] = [];
  errorMessage;
  constructor(
    private taskService: TaskService,
    private userService: UserService
  ) {}

  ngOnInit() {
    console.log("Dashboard");
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        console.log(this.users);
      },
      error: (err) => {
        this.errorMessage = "Failed to load user";
      },
    });
  }
  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }

  deleteHero() {
    this.isDelete = !this.isDelete;
    console.log(this.isDelete);
  }
}
