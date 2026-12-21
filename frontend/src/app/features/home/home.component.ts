import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Homes } from "../../core/services/models/homes";
@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {
  @Input() homeDetails: Homes;
}
