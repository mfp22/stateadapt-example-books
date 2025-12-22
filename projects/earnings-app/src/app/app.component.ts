import { Component } from '@angular/core';
import { LoginPageComponent } from '../../../auth/src/lib/login-page/login-page.component';
import { RouterLinkActive, RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { UserDropdownComponent } from '../../../auth/src/lib/user-dropdown/user-dropdown.component';
import { MatSidenavContainer, MatSidenav } from '@angular/material/sidenav';
import { MatIcon } from '@angular/material/icon';
import { MatMiniFabButton, MatAnchor } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'book-co-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    MatToolbar,
    MatMiniFabButton,
    MatIcon,
    MatSidenavContainer,
    MatSidenav,
    UserDropdownComponent,
    NgFor,
    MatAnchor,
    RouterLinkActive,
    RouterLink,
    LoginPageComponent,
  ],
})
export class AppComponent {
  title = 'Book Earnings';
  links = [{ path: '/books', icon: 'book', label: 'Books' }];
}
