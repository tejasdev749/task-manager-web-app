import { Injectable } from "@angular/core";
import { Homes } from "../core/services/models/homes";
@Injectable({
  providedIn: "root",
})
export class HousingService {
  homes: Homes[] = [
    {
      id: 181,
      location: "Irving",
      area: 300,
    },
    { id: 182, location: "Delmond", area: 400 },
  ];
  constructor() {}

  getAllHousingDetails(): Homes[] {
    return this.homes;
  }

  getHousingDetailsId(id: number): Homes | undefined {
    return this.homes.find((housing) => housing.id === id);
  }
}
