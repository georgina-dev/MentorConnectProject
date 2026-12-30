
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError
} from 'rxjs';
import { AuthService } from '../services/auth';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthRequest =
    req.url.includes('/api/accounts/login/') ||
    req.url.includes('/api/accounts/register/') ||
    req.url.includes('/api/accounts/token/refresh/');

  const accessToken =
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token');

  if (accessToken && !isAuthRequest) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`
      }
    });
  }

  return next(req).pipe(
    catchError(error => {

      if (error.status !== 401 || isAuthRequest) {
        return throwError(() => error);
      }

      const refreshToken =
        localStorage.getItem('refresh_token') ||
        sessionStorage.getItem('refresh_token');

      if (!refreshToken) {
        clearAuthData();
        router.navigate(['/login']);
        return throwError(() => error);
      }

      if (!isRefreshing) {

        isRefreshing = true;
        refreshTokenSubject.next(null);

        return authService.refreshToken(refreshToken).pipe(

          switchMap(response => {

            isRefreshing = false;

            saveNewAccessToken(response.access);
            refreshTokenSubject.next(response.access);

            const retryRequest = req.clone({
              setHeaders: {
                Authorization: `Bearer ${response.access}`
              }
            });

            return next(retryRequest);
          }),

          catchError(refreshError => {

            clearAuthData();
            refreshTokenSubject.next('');

            router.navigate(['/login']);

            return throwError(() => refreshError);
          }),

          finalize(() => {
            isRefreshing = false;
          })
        );

      } else {

        return refreshTokenSubject.pipe(
          filter(token => token !== null),
          take(1),
          switchMap(token => {

            if (!token) {
              return throwError(() => error);
            }

            const retryRequest = req.clone({
              setHeaders: {
                Authorization: `Bearer ${token}`
              }
            });

            return next(retryRequest);
          })
        );
      }
    })
  );
};

function saveNewAccessToken(accessToken: string): void {

  if (localStorage.getItem('refresh_token')) {
    localStorage.setItem('access_token', accessToken);
  } else {
    sessionStorage.setItem('access_token', accessToken);
  }
}

function clearAuthData(): void {

  const keys = [
    'access_token',
    'refresh_token',
    'user_role',
    'is_staff'
  ];

  keys.forEach(key => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}
