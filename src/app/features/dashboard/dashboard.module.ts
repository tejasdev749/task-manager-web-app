import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { SharedModule } from "../../shared/shared.module";
import { RadioButtonModule } from "primeng/radiobutton";
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [DashboardComponent],
  imports: [CommonModule, FormsModule, SharedModule, RadioButtonModule],
  exports: [DashboardComponent],
})
export class DashboardModule {}
