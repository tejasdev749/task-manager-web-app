import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  SimpleChanges,
} from "@angular/core";
import { Subscription } from "rxjs";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  standalone: true,
  selector: "app-hero-detail",
  templateUrl: "./hero-detail.component.html",
  styleUrls: ["./hero-detail.component.css"],
  imports: [CommonModule, FormsModule, RouterModule],
})
export class HeroDetailComponent implements OnInit {
  @Input() heroImageUrl;
  @Input() isHeroDelete;
  @Output() deleteImage = new EventEmitter();
  name;
  constructor() {}

  ngOnInit(): void {}

  onImageClick() {
    console.log("onImageClick", this.name);
    this.deleteImage.emit();
  }
}
