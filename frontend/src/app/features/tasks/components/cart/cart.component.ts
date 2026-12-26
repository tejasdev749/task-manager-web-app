import { Component, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { Subscription, Observable, of, from } from "rxjs";
import { ReactiveFormsModule } from "@angular/forms";

@Component({
  standalone: true,
  selector: "app-cart",
  templateUrl: "./cart.component.html",
  styleUrls: ["./cart.component.css"],
  imports: [ReactiveFormsModule],
})
export class CartComponent implements OnInit {
  name = new FormControl("");
  address = new FormControl("");
  email = new FormControl("");
  subscription: Subscription;
  // Create an Observable that will start listening to geolocation updates
  // when a consumer subscribes.
  locations = new Observable((observer) => {
    let watchId: number;

    // Simple geolocation API check provides values to publish
    if ("geolocation" in navigator) {
      watchId = navigator.geolocation.watchPosition(
        (position: GeolocationPosition) => {
          observer.next(position);
        },
        (error: GeolocationPositionError) => {
          observer.error(error);
        }
      );
    } else {
      observer.error("Geolocation not available");
    }

    // When the consumer unsubscribes, clean up data ready for next subscription.
    return {
      unsubscribe() {
        navigator.geolocation.clearWatch(watchId);
      },
    };
  });

  // Call subscribe() to start listening for updates.
  locationsSubscription = this.locations.subscribe({
    next(position) {
      console.log("Current Position: ", position);
    },
    error(msg) {
      console.log("Error Getting Location: ", msg);
    },
  });

  constructor() {}

  ngOnInit(): void {
    this.subscription = this.name.valueChanges.subscribe((newValue) => {
      console.log("Name changed to:", newValue);
      if (newValue === "Bob") {
        this.address.setValue("52 Street Dalister");
      }
    });
    // Stop listening for location after 10 seconds
    setTimeout(() => {
      this.locationsSubscription.unsubscribe();
    }, 10000);
  }

  numbers = of(11, 222, 33, 44, 55);
  numberSubscription = this.numbers.subscribe((value) => {
    console.log(value);
  });

  alphabets = from(["a", "b", "c"]);
  alphabetsSubscription = this.alphabets.subscribe((value) => {
    console.log(value);
  });

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  onSubmit(event): void {
    event?.preventDefault();
    console.log("Data: ", this.name, this.address, this.email);
  }
}
