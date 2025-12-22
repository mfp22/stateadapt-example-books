import { Component, inject } from '@angular/core';
import { LoginPageActions } from '@book-co/auth/actions';
import { AuthStateService } from '@book-co/shared-state-auth';
import { LoginFormComponent } from '../login-form/login-form.component';
import { MatCard } from '@angular/material/card';
import { RouterOutlet } from '@angular/router';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { NgIf } from '@angular/common';

@Component({
  selector: 'bco-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    MatProgressSpinner,
    RouterOutlet,
    MatCard,
    LoginFormComponent,
  ],
})
export class LoginPageComponent {
  store = inject(AuthStateService).store;

  gettingStatus = this.store.gettingStatus;
  user = this.store.user;
  error = this.store.error;

  login$ = LoginPageActions.login$;
}
