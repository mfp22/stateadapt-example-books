import { BookModel, BookRequiredProps } from '@book-co/shared-models';
import { source } from '@state-adapt/rxjs';

// https://state-adapt.github.io/docs/rxjs#source
export const saveBook$ = source<BookRequiredProps | BookModel>('saveBook$');
export const deleteBook$ = source<string>('deleteBook$');
