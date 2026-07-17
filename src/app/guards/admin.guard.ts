import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (await auth.isAdmin()) {
    return true;
  }

  router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
  return false;
};
