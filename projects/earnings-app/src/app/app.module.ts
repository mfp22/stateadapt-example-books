import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import {
  NgModule,
  // ɵprovideZonelessChangeDetection
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginPageComponent, UserDropdownComponent } from '@book-co/auth';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    RouterModule.forRoot([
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
    HttpClientModule,
    LoginPageComponent,
    UserDropdownComponent,
  ],
  // providers: [ɵprovideZonelessChangeDetection()],
  bootstrap: [AppComponent],
})
export class AppModule {}
