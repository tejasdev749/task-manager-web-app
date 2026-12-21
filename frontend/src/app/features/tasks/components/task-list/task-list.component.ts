import { Component, OnInit } from "@angular/core";
import { TaskService } from "../../../../core/services/task.service";
import { UserService, User } from "../../../../core/services/user.service";
import { HomeComponent } from "../../../home/home.component";
import { HeroDetailComponent } from "../hero-detail/hero-detail.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-task-list",
  standalone: true,
  templateUrl: "./task-list.component.html",
  styleUrls: ["./task-list.component.css"],
  imports: [
  HomeComponent,
  HeroDetailComponent,
  RouterModule,
  CommonModule,
  ],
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
