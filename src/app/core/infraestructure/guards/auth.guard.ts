import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../domain/services/auth.service';

/**
 * Guard para validar que el usuario este autenticado
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);

  const isAuthenticated = authService.isAuthenticated();
  if (!isAuthenticated) {
    const router = inject(Router);
    router.navigate(['/login']);
    return false;
  }

  return true;
};


/**
 * Guard para validar que el usuario NO este autenticado
 */
export const noAuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);

  const isAuthenticated = authService.isAuthenticated();
  if (isAuthenticated) {
    const router = inject(Router);
    router.navigate(['/']);
    return false;
  }

  return true;
};
