import { source } from '@state-adapt/rxjs';
import { LoginEvent } from 'projects/auth/src/lib/login-form/login-form.component';

// https://state-adapt.github.io/docs/rxjs#source
export const enter$ = source<void>('enter$');
export const login$ = source<LoginEvent>('login$');
