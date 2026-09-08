import { Component } from '@angular/core';
import { LoginPageComponent } from '../../../auth/src/lib/login-page/login-page.component';
import { RouterLinkActive, RouterLink } from '@angular/router';
import { UserDropdownComponent } from '../../../auth/src/lib/user-dropdown/user-dropdown.component';
import { MatSidenavContainer, MatSidenav } from '@angular/material/sidenav';
import { MatIcon } from '@angular/material/icon';
import { MatMiniFabButton, MatAnchor } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';

function doThing() {
  console.log('asdf');
}

@Component({
  selector: 'book-co-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    MatToolbar,
    MatMiniFabButton,
    MatIcon,
    MatSidenavContainer,
    MatSidenav,
    UserDropdownComponent,
    MatAnchor,
    RouterLinkActive,
    RouterLink,
    LoginPageComponent,
  ],
})
export class AppComponent {
  title = 'Book Earnings';
  links = [{ path: '/books', icon: 'book', label: 'Books' }];
  doThing2 = doThing;
  a = 1;
  constructor() {
    this.a = 4;
  }

  doStuff() {
    this.doThing2();
    this.a++;
  }
}
