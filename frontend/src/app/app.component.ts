import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { SharedModule } from "./shared/shared.module";

@Component({
  standalone: true,
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
  imports: [RouterModule, SharedModule],
})
export class AppComponent {
  title = "component-overview";
  isSpecial = true;
  currentClasses: Record<string, boolean> = {};

  setCurrentClasses() {
    this.isSpecial = !this.isSpecial;
    this.currentClasses = {
      special: this.isSpecial,
      specialFont: this.isSpecial,
    };
  }
}
