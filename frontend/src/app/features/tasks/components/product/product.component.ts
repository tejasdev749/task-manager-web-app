import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  standalone: true,
  selector: "app-product",
  templateUrl: "./product.component.html",
  styleUrls: ["./product.component.css"],
  imports: [FormsModule],
})
export class ProductComponent implements OnInit {
  productName = "";
  color = "";
  constructor() {}

  ngOnInit(): void {}
  onSubmit(): void {
    console.log("Data:", this.productName, this.color);
  }
}
