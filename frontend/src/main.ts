import { AppComponent } from "./app/app.component";
import { bootstrapApplication } from "@angular/platform-browser";
import { Routes, provideRouter } from "@angular/router";
import { TaskListComponent } from "./app/features/tasks/components/task-list/task-list.component";
import { DashboardComponent } from "./app/features/dashboard/dashboard/dashboard.component";

const routeConfig: Routes = [
  {
    path: "dashboard",
    component: DashboardComponent,
    title: "Dashboard page",
  },
  {
    path: "tasks",
    component: TaskListComponent,
    title: "Tasklist page",
  },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routeConfig)],
}).catch((err) => console.error(err));
