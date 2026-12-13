import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Subscription, Observable } from "rxjs";

@Component({
  selector: "app-cart",
  templateUrl: "./cart.component.html",
  styleUrls: ["./cart.component.css"],
})
export class CartComponent implements OnInit {
  name = new FormControl("");
  address = new FormControl("");
  email = new FormControl("");
  subscription: Subscription;
  constructor() {}

  ngOnInit(): void {
    this.subscription = this.name.valueChanges.subscribe((newValue) => {
      console.log("Name changed to:", newValue);
      if (newValue === "Bob") {
        this.address.setValue("52 Street Dalister");
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  onSubmit(event): void {
    event?.preventDefault();
    console.log("Data: ", this.name, this.address, this.email);
  }
}
