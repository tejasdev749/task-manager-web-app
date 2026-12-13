import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
@Component({
  selector: "app-cart",
  templateUrl: "./cart.component.html",
  styleUrls: ["./cart.component.css"],
})
export class CartComponent implements OnInit {
  name = new FormControl("");
  address = new FormControl("");
  email = new FormControl("");

  constructor() {}

  ngOnInit(): void {}

  onSubmit(event): void {
    event?.preventDefault();
    console.log("Data: ", this.name, this.address, this.email);
  }
}
