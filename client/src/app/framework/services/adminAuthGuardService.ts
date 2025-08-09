import { CanActivateFn, Router } from '@angular/router';
import { inject } from "@angular/core";
import { AuthService } from './authService';

export const AdminAuthGuardService: CanActivateFn = () => {
  const isAdmin = inject(AuthService).isAdmin();  
  const isAuthenticated = inject(AuthService).isLoggedIn();
  const router = inject(Router);

  if (isAdmin && isAuthenticated) {
    return true;
  } else {
    router.navigate(['/Login']);
    return false;
  }
}