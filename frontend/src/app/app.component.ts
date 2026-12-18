import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'component-overview';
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
