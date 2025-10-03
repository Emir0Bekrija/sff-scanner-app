import { inject } from '@angular/core';
import { FirebaseService } from './services/firebase';
import { Router } from '@angular/router';

export function authGuard() {
  const firebase = inject(FirebaseService);
  const router = inject(Router);

  const user = firebase.auth.currentUser;

  if (user) return true;

  router.navigateByUrl('/login');
  return false;
}
