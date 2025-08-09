import { CanActivateFn, Router } from '@angular/router';
import { inject } from "@angular/core";
import { AuthService } from './authService';

export const AuthGuardService: CanActivateFn = () => {
  const isAuthenticated = inject(AuthService).isLoggedIn();  
  const router = inject(Router);

  if (isAuthenticated) {
    return true;
  } else {
    router.navigate(['/Login']);
    return false;
  }
}