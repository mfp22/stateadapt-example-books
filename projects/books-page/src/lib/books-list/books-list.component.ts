import { Component, EventEmitter, Output, inject, input } from '@angular/core';
import { BookModel } from '@book-co/shared-models';
import { BooksListStateService } from './books-list.store';
import { BookActionsComponent } from '../book-actions/book-actions.component';
import { CurrencyPipe } from '@angular/common';
import { MatList, MatListItem } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import {
  MatButtonToggleGroup,
  MatButtonToggle,
} from '@angular/material/button-toggle';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent,
} from '@angular/material/card';

@Component({
    selector: 'bco-books-list',
    templateUrl: './books-list.component.html',
    styleUrls: ['./books-list.component.scss'],
    imports: [
        MatCard,
        MatCardHeader,
        MatCardTitle,
        MatButtonToggleGroup,
        MatButtonToggle,
        MatIcon,
        MatCardContent,
        MatList,
        MatListItem,
        BookActionsComponent,
        CurrencyPipe,
    ]
})
export class BooksListComponent {
  readonly books = input<BookModel[] | null>([]);
  @Output() select = new EventEmitter();
  @Output() delete = new EventEmitter();
  store = inject(BooksListStateService).store;
}
