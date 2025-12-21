import { Injectable, inject } from '@angular/core';
import { BooksPageActions } from '@book-co/books-page/actions';
import { BookModel, isBookModel } from '@book-co/shared-models';
import { BooksService } from '@book-co/shared-services';
import { adapt } from '@state-adapt/angular';
import { Action, getAction } from '@state-adapt/core';
import { createEntityState } from '@state-adapt/core/adapters';
import { getRequestSources } from '@state-adapt/rxjs';
import { Observable } from 'rxjs';
import { concatMap, filter, map, tap } from 'rxjs/operators';
import { State, adapter } from './books.adapter';

export const initialState: State = {
  activeBookId: null,
  isLoading: true,
  error: null,
  books: createEntityState(),
};

@Injectable({ providedIn: 'root' })
export class BooksStateService {
  store = adapt(initialState, {
    adapter,
    sources: () => {
      const booksService = inject(BooksService);

      // https://state-adapt.github.io/api/rxjs/index/getRequestSources.html
      const booksRequestSources = getRequestSources(
        'books',
        booksService.fetchAll()
      );

      const bookCreated$ = BooksPageActions.saveBook$.pipe(
        filter((payload) => !('id' in payload)),
        concatMap((payload) => booksService.create(payload))
      );

      const bookUpdated$ = BooksPageActions.saveBook$.pipe(
        filter(isBookModel),
        concatMap(
          (payload) =>
            booksService
              .update(payload.id, payload)
              .pipe(map((book) => getAction('bookUpdated$', [book.id, book]))) // https://state-adapt.github.io/api/core/src/getAction.html
        )
      );

      const bookDeleted$ = BooksPageActions.deleteBook$.pipe(
        concatMap((payload) =>
          booksService
            .delete(payload)
            // https://state-adapt.github.io/api/core/src/getAction.html
            .pipe(map(() => getAction('bookDeleted$', payload)))
        )
      );

      return {
        receiveBooks: booksRequestSources.success$,
        receiveError: booksRequestSources.error$,
        addBook: bookCreated$,
        updateBook: bookUpdated$ as Observable<Action<[string, BookModel]>>, // https://state-adapt.github.io/api/core/src/Action.html
        removeBooksOne: bookDeleted$,
      };
    },
    path: 'books',
  });
}
