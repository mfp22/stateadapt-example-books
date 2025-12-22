import { Component, EventEmitter, Output, input } from '@angular/core';
import { MatMenuTrigger, MatMenu, MatMenuItem } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
    selector: 'bco-book-actions',
    templateUrl: './book-actions.component.html',
    styleUrls: ['./book-actions.component.scss'],
    imports: [MatIconButton, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem]
})
export class BookActionsComponent {
  readonly isOnSmallDevice = input<boolean | null>(false);
  @Output() delete = new EventEmitter();
  @Output() select = new EventEmitter();
}
