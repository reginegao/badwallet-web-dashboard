import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const role = route.data?.['role'];
  const currentRole = localStorage.getItem('badwallet-role') ?? 'client';

  if (role === 'agent' && currentRole !== 'agent') {
    return router.createUrlTree(['/dashboard']);
  }

  return true;
};
