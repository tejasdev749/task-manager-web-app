import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { TaskListComponent } from "./components/task-list/task-list.component";
import { TaskDetailComponent } from "./components/task-detail/task-detail.component";
import { CartComponent } from "./components/cart/cart.component";
import { ProductComponent } from "./components/product/product.component";

const routes: Routes = [
  {
    path: "",
    component: TaskListComponent,
  },
  {
    path: "cart",
    component: CartComponent,
  },
  {
    path: "product",
    component: ProductComponent,
  },
  {
    path: ":id",
    component: TaskDetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TasksRoutingModule {}
