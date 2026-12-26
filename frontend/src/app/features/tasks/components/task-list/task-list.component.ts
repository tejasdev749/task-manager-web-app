import { Component, inject } from "@angular/core";
import { TaskService } from "../../../../core/services/task.service";
import { UserService, User } from "../../../../core/services/user.service";
import { HomeComponent } from "../../../home/home.component";
import { HeroDetailComponent } from "../hero-detail/hero-detail.component";
import { RouterModule, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { Homes } from "../../../../core/services/models/homes";
import { HousingService } from "../../../../service/housing.service";
import { TaskFormComponent } from "../task-form/task-form.component";

@Component({
  selector: "app-task-list",
  standalone: true,
  templateUrl: "./task-list.component.html",
  styleUrls: ["./task-list.component.css"],
  imports: [
    HomeComponent,
    HeroDetailComponent,
    RouterModule,
    RouterLink,
    CommonModule,
    TaskFormComponent,
  ],
})
export class TaskListComponent {
  isUnchanged = true;
  imgUrl = "https://picsum.photos/200/300";
  isSpecial = true;
  isDelete = false;
  users: User[] = [];
  errorMessage;
  homes: Homes[] = [];
  taskService = inject(TaskService);
  userService = inject(UserService);
  homeService = inject(HousingService);
  tasks$;
  shouldShowTasks = true;
  shouldAddTask = false;
  constructor() {
    this.homes = this.homeService.homes;
    this.tasks$ = this.taskService.tasks$;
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

  onAddTask() {
    this.shouldShowTasks = false;
    this.shouldAddTask = true;
  }
}
