import { Component, inject } from '@angular/core';
import { UserDropdownActions } from '@book-co/auth/actions';
import { AuthStateService } from '@book-co/shared-state-auth';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { NgIf } from '@angular/common';

@Component({
  selector: 'bco-user-dropdown',
  templateUrl: './user-dropdown.component.html',
  styleUrls: ['./user-dropdown.component.scss'],
  standalone: true,
  imports: [NgIf, MatIconButton, MatIcon],
})
export class UserDropdownComponent {
  store = inject(AuthStateService).store;

  user = this.store.user;

  logout$ = UserDropdownActions.logout$;
}
