import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { ListItemComponent } from '../list-item/list-item.component';
import { CardType } from '../../model/card.model';

@Component({
  standalone: true,
  selector: 'app-card',
  template: `
    <div
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
      [class]="customClass()">
      <ng-content select=".card-image"></ng-content>
      <section>
        @for (item of list(); track item) {
          <app-list-item
            [name]="item.firstName"
            [id]="item.id"
            [type]="type()"></app-list-item>
        }
      </section>
        <ng-content select=".add-item"></ng-content>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ListItemComponent],
})
export class CardComponent {

  readonly list = input<any[] | null>(null);
  readonly customClass = input('');
  readonly type = input.required<CardType>();

}
