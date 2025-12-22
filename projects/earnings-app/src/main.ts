import {
  enableProdMode,
  // provideExperimentalZonelessChangeDetection,
} from '@angular/core';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    // provideExperimentalZonelessChangeDetection(),
    provideAnimations(),
    provideRouter([
      {
        path: 'books',
        pathMatch: 'full',
        loadComponent: () =>
          import('@book-co/books-page').then((m) => m.BooksPageComponent),
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'books',
      },
    ]),
    provideHttpClient(withInterceptorsFromDi()),
  ],
}).catch((err) => console.error(err));
