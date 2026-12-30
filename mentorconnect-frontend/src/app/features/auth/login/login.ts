import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthService } from '../../../core/services/auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  passwordVisible = false;

  private authService = inject(AuthService);
  private router = inject(Router);

  isSubmitting = false;
  loginError = '';
  loginSuccess = '';

  loginForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]),

    rememberMe: new FormControl(false)
  });

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  
onSubmit() {

  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  const email = this.loginForm.controls.email.value ?? '';
  const password = this.loginForm.controls.password.value ?? '';

  this.isSubmitting = true;
  this.loginError = '';
  this.loginSuccess = '';

  this.authService.login({ email, password }).subscribe({

    next: (response) => {

      this.isSubmitting = false;

      const authKeys = [
      'access_token',
      'refresh_token',
      'user_role',
      'is_staff'
    ];

    authKeys.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });

      const rememberMe = this.loginForm.controls.rememberMe.value;

      // Store tokens according to the Remember Me choice
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem('access_token', response.access);
      storage.setItem('refresh_token', response.refresh);
      storage.setItem('user_role', response.role);
      storage.setItem('is_staff', String(response.is_staff));

      this.loginSuccess = 'Login successful!';

      console.log('Login successful.');

      // Redirect users according to their roles
      if (response.is_staff) {

        this.router.navigate(['/admin/dashboard']);

      } else {

        switch (response.role) {

          case 'STUDENT':
            this.router.navigate(['/dashboard/student']);
            break;

          case 'MENTOR':
            this.router.navigate(['/dashboard/mentor']);
            break;

          case 'EXPERT':
            this.router.navigate(['/dashboard/expert']);
            break;

          default:
            this.loginError = 'Unrecognised user role.';
            break;

        }

      }
    },

    error: (error) => {

      this.isSubmitting = false;

      console.error('Login failed:', error);

      this.loginError = 'Invalid email address or password.';
    }

  });
}

}
