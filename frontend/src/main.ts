import { AppComponent } from "./app/app.component";
import { bootstrapApplication } from "@angular/platform-browser";
import { Routes, provideRouter } from "@angular/router";
import { TaskListComponent } from "./app/features/tasks/components/task-list/task-list.component";
import { DashboardComponent } from "./app/features/dashboard/dashboard/dashboard.component";
import { CartComponent } from "./app/features/tasks/components/cart/cart.component";
import { ProductComponent } from "./app/features/tasks/components/product/product.component";
import { TaskDetailComponent } from "./app/features/tasks/components/task-detail/task-detail.component";
import { provideHttpClient } from "@angular/common/http";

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
    children: [
      {
        path: "cart",
        component: CartComponent,
      },
      {
        path: "product",
        component: ProductComponent,
      },
      {
        path: "task-details:id",
        component: TaskDetailComponent,
      },
    ],
  },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routeConfig), provideHttpClient()],
}).catch((err) => console.error(err));
