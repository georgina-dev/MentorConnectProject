
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';

type UserRole = 'STUDENT' | 'MENTOR' | 'EXPERT';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  // Current step in registration process
  currentStep = 1;

  // Currently selected role
  selectedRole: UserRole = 'STUDENT';

  passwordVisible = false;
  confirmPasswordVisible = false;

  isSubmitting = false;
  registrationSuccess = '';
  registrationError = '';

  registerForm = new FormGroup({

    // Common fields
    fullName: new FormControl('', [
      Validators.required
    ]),

    username: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ]),

    // Student fields
    institution: new FormControl(''),
    programme: new FormControl(''),
    studyLevel: new FormControl(''),

    // Mentor fields
    profession: new FormControl(''),
    organisation: new FormControl(''),
    yearsExperience: new FormControl(''),

    // Expert fields
    expertiseArea: new FormControl(''),
    specialisation: new FormControl('')

  });

// private authService = inject(AuthService);

  constructor(private authService: AuthService) {
    this.updateRoleValidators();
  }

  // Change the selected role
selectRole(role: UserRole) {

  // Do nothing if the selected role is already active
  if (this.selectedRole === role) {
    return;
  }

  // Reset common account fields
  this.registerForm.controls.fullName.reset('');
  this.registerForm.controls.username.reset('');
  this.registerForm.controls.email.reset('');
  this.registerForm.controls.password.reset('');
  this.registerForm.controls.confirmPassword.reset('');

  // Clear Student fields
  this.registerForm.patchValue({
    institution: '',
    programme: '',
    studyLevel: '',

    // Clear Mentor fields
    profession: '',
    organisation: '',
    yearsExperience: '',

    // Clear Expert fields
    expertiseArea: '',
    specialisation: ''
  });

  // Update the selected role
  this.selectedRole = role;

  // Apply the appropriate validators
  this.updateRoleValidators();
}

// Move to the next registration step
goToNextStep() {

  if (
    this.registerForm.controls.fullName.invalid ||
    this.registerForm.controls.username.invalid ||
    this.registerForm.controls.email.invalid ||
    this.registerForm.controls.password.invalid ||
    this.registerForm.controls.confirmPassword.invalid
  ) {
    this.registerForm.controls.fullName.markAsTouched();
    this.registerForm.controls.username.markAsTouched();
    this.registerForm.controls.email.markAsTouched();
    this.registerForm.controls.password.markAsTouched();
    this.registerForm.controls.confirmPassword.markAsTouched();

    return;
  }

  const { password, confirmPassword } = this.registerForm.value;

  if (password !== confirmPassword) {
    this.registerForm.controls.confirmPassword.setErrors({
      passwordMismatch: true
    });

    return;
  }

  this.currentStep = 2;
}

// Return to the previous registration step
goToPreviousStep() {
  this.currentStep = 1;
}

  // Apply validation to the fields belonging to the selected role
  updateRoleValidators() {

    const controls = this.registerForm.controls;

    // Clear validators from all role-specific fields
    controls.institution.clearValidators();
    controls.programme.clearValidators();
    controls.studyLevel.clearValidators();

    controls.profession.clearValidators();
    controls.organisation.clearValidators();
    controls.yearsExperience.clearValidators();

    controls.expertiseArea.clearValidators();
    controls.specialisation.clearValidators();

    // Apply validators to the selected role
    if (this.selectedRole === 'STUDENT') {

      controls.institution.setValidators([Validators.required]);
      controls.programme.setValidators([Validators.required]);
      controls.studyLevel.setValidators([Validators.required]);

    } else if (this.selectedRole === 'MENTOR') {

      controls.profession.setValidators([Validators.required]);
      controls.organisation.setValidators([Validators.required]);
      controls.yearsExperience.setValidators([Validators.required]);

    } else if (this.selectedRole === 'EXPERT') {

      controls.expertiseArea.setValidators([Validators.required]);
      controls.specialisation.setValidators([Validators.required]);

    }

    // Recalculate validation status
    Object.values(controls).forEach(control => {
      control.updateValueAndValidity();
    });
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }

onSubmit() {
  console.log('Create Account button triggered');

  
  console.log('Form validity:', this.registerForm.valid);
  console.log('Form errors:', this.registerForm.errors);
  
  if (this.currentStep === 1) {
    this.goToNextStep();
    return;
  }

  if (this.registerForm.invalid) {
    console.log('Form is invalid')
    this.registerForm.markAllAsTouched();
    return;
  }

  console.log('Form passed validation');

  const { password, confirmPassword } = this.registerForm.value;

  if (password !== confirmPassword) {
    this.registerForm.controls.confirmPassword.setErrors({
      passwordMismatch: true
    });

    return;
  }

  // Separate the full name into first and last names
  const fullName = (this.registerForm.controls.fullName.value ?? '').trim();

  const nameParts = fullName.split(/\s+/);

  const firstName = nameParts.shift() ?? '';
  const lastName = nameParts.join(' ');

  // Prepare the data expected by Django

// Prepare the common account information
const userData: any = {
  first_name: firstName,
  last_name: lastName,
  username: this.registerForm.controls.username.value,
  email: this.registerForm.controls.email.value,
  password: password,
  confirm_password: confirmPassword,
  role: this.selectedRole
};

// Add Student profile information
if (this.selectedRole === 'STUDENT') {

  userData.institution =
    this.registerForm.controls.institution.value;

  userData.programme =
    this.registerForm.controls.programme.value;

  userData.study_level =
    this.registerForm.controls.studyLevel.value;
}

// Add Mentor profile information
else if (this.selectedRole === 'MENTOR') {

  userData.profession =
    this.registerForm.controls.profession.value;

  userData.organisation =
    this.registerForm.controls.organisation.value;

  userData.years_experience =
    Number(this.registerForm.controls.yearsExperience.value);
}

// Add Expert profile information
else if (this.selectedRole === 'EXPERT') {

  userData.expertise_area =
    this.registerForm.controls.expertiseArea.value;

  userData.specialisation =
    this.registerForm.controls.specialisation.value;
}


  this.isSubmitting = true;
  this.registrationError = '';
  this.registrationSuccess = '';

  // Send registration details to Django
  this.authService.register(userData).subscribe({

    next: (response) => {
      this.isSubmitting = false;

      this.registrationSuccess = response.message;

      console.log('Registration successful:', response);
    },

    error: (error) => {
      this.isSubmitting = false;

      console.error('Registration failed:', error);

      if (error.error?.username) {
        this.registrationError = 'This username is already taken.';
      } else if (error.error?.email) {
        this.registrationError = 'An account with this email already exists.';
      } else if (error.error?.password) {
        this.registrationError = 'Please choose a stronger password.';
      } else if (error.error?.confirm_password) {
        this.registrationError = 'Your passwords do not match.';
      } else {
        this.registrationError =
          error.error?.detail ||
          'Registration failed. Please check your details and try again.';
      }
    }

  });

}
}
