import { Component, computed, inject } from '@angular/core';
import { BooksPageActions } from '@book-co/books-page/actions';
import { sortBooks } from '@book-co/shared-models';
import { BooksStateService } from '@book-co/shared-state-books';
import { BooksListStateService } from '../books-list/books-list.store';
import { BookDetailComponent } from '../book-detail/book-detail.component';
import { BooksListComponent } from '../books-list/books-list.component';
import { BooksTotalComponent } from '../books-total/books-total.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { NgIf, JsonPipe } from '@angular/common';

@Component({
  selector: 'bco-books-page',
  templateUrl: './books-page.component.html',
  styleUrls: ['./books-page.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    MatProgressSpinner,
    BooksTotalComponent,
    BooksListComponent,
    BookDetailComponent,
    JsonPipe,
  ],
})
export class BooksPageComponent {
  store = inject(BooksStateService).store;

  isLoading = this.store.isLoading;
  error = this.store.error;
  booksAll = this.store.booksAll;
  currentBook = this.store.activeBook;
  total = this.store.earningsTotals;

  booksList = inject(BooksListStateService).store;

  booksSorted = computed(() =>
    sortBooks(
      this.booksList.sortOrder(),
      this.booksList.sortProp(),
      this.booksAll()
    )
  );

  delete$ = BooksPageActions.deleteBook$;
  save$ = BooksPageActions.saveBook$;
}
