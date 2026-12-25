
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('userRole');
  
  console.log('User ID : ', userId);
console.log('User Role : ', userRole);

  // Check Login
  if (!userId) {
    router.navigate(['/login']);
    return false;
  }

  // Check Admin Role
  if (userRole !== 'Admin') {
    router.navigate(['/']);
    return false;
  }

  return true;
};

