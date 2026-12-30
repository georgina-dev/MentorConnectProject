
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const userRole =
    localStorage.getItem('user_role') ||
    sessionStorage.getItem('user_role');

  const isStaff =
    localStorage.getItem('is_staff') ||
    sessionStorage.getItem('is_staff');

  // Allow privileged staff accounts into the admin area
  if (state.url.startsWith('/admin') && isStaff === 'true') {
    return true;
  }

  // Restrict access to the admin area
  if (state.url.startsWith('/admin')) {
    return router.createUrlTree(['/login']);
  }

  // Check the user's role against the requested dashboard
  const allowedRole = route.data['role'];

  if (userRole === allowedRole) {
    return true;
  }

  // Redirect users to their own dashboard
  switch (userRole) {
    case 'STUDENT':
      return router.createUrlTree(['/dashboard/student']);

    case 'MENTOR':
      return router.createUrlTree(['/dashboard/mentor']);

    case 'EXPERT':
      return router.createUrlTree(['/dashboard/expert']);

    default:
      return router.createUrlTree(['/login']);
  }
};
