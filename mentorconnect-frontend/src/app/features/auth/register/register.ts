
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

  currentSkillOptions = [
  'HTML',
  'CSS',
  'JavaScript',
  'Python',
  'Data Analysis',
  'Graphic Design',
  'Communication',
  'Project Management'
  ];

  selectedCurrentSkills: string[] = [];

  learningSkillOptions = [
  'Web Development',
  'Python',
  'Machine Learning',
  'UI/UX Design',
  'Public Speaking',
  'Leadership',
  'Entrepreneurship',
  'Research'
  ];

  selectedLearningSkills: string[] = [];

interestOptions = [
  'Technology',
  'Education',
  'Business',
  'Science',
  'Research',
  'Healthcare',
  'Agriculture',
  'Creative Arts'
];

selectedInterests: string[] = [];

offeredSkillOptions = [
  'Programming',
  'Web Development',
  'Graphic Design',
  'Data Analysis',
  'Communication',
  'Leadership',
  'Research',
  'Project Management'
];

selectedOfferedSkills: string[] = [];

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

  // STEP 1: Validate account details
  if (this.currentStep === 1) {

    const accountControls = [
      this.registerForm.controls.fullName,
      this.registerForm.controls.username,
      this.registerForm.controls.email,
      this.registerForm.controls.password,
      this.registerForm.controls.confirmPassword
    ];

    const accountInvalid = accountControls.some(
      control => control.invalid
    );

    if (accountInvalid) {
      accountControls.forEach(control => control.markAsTouched());
      return;
    }

    const { password, confirmPassword } = this.registerForm.value;

    if (password !== confirmPassword) {
      this.registerForm.controls.confirmPassword.setErrors({
        passwordMismatch: true
      });

      return;
    }
  }

  // STEP 2: Validate role-specific information
  else if (this.currentStep === 2) {

    const controls = this.registerForm.controls;

    let roleControls;

    if (this.selectedRole === 'STUDENT') {
      roleControls = [
        controls.institution,
        controls.programme,
        controls.studyLevel
      ];
    }

    else if (this.selectedRole === 'MENTOR') {
      roleControls = [
        controls.profession,
        controls.organisation,
        controls.yearsExperience
      ];
    }

    else {
      roleControls = [
        controls.expertiseArea,
        controls.specialisation
      ];
    }

    const roleInvalid = roleControls.some(
      control => control.invalid
    );

    if (roleInvalid) {
      roleControls.forEach(control => control.markAsTouched());
      return;
    }
  }

  // Move forward, without exceeding Step 3
  if (this.currentStep < 3) {
    this.currentStep++;
  }
}


// Return to the previous registration step
goToPreviousStep() {
  if (this.currentStep > 1) {
    this.currentStep--;
  }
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

  toggleCurrentSkill(skill: string) {
    if (this.selectedCurrentSkills.includes(skill)) {
      this.selectedCurrentSkills =
        this.selectedCurrentSkills.filter(item => item !== skill);
    } else {
      this.selectedCurrentSkills = [
        ...this.selectedCurrentSkills,
        skill
      ];
    }
  }

  toggleLearningSkill(skill: string) {
  if (this.selectedLearningSkills.includes(skill)) {
    this.selectedLearningSkills =
      this.selectedLearningSkills.filter(item => item !== skill);
  } else {
    this.selectedLearningSkills = [
      ...this.selectedLearningSkills,
      skill
    ];
  }
}

toggleInterest(interest: string) {
  if (this.selectedInterests.includes(interest)) {
    this.selectedInterests =
      this.selectedInterests.filter(item => item !== interest);
  } else {
    this.selectedInterests = [
      ...this.selectedInterests,
      interest
    ];
  }
}

toggleOfferedSkill(skill: string) {
  if (this.selectedOfferedSkills.includes(skill)) {
    this.selectedOfferedSkills =
      this.selectedOfferedSkills.filter(item => item !== skill);
  } else {
    this.selectedOfferedSkills = [
      ...this.selectedOfferedSkills,
      skill
    ];
  }
}

  addCustomCurrentSkill(skill: string) {
    const trimmedSkill = skill.trim();

    if (!trimmedSkill) return;

    const alreadySelected = this.selectedCurrentSkills.some(
      item => item.toLowerCase() === trimmedSkill.toLowerCase()
    );

    if (!alreadySelected) {
      this.selectedCurrentSkills = [
        ...this.selectedCurrentSkills,
        trimmedSkill
      ];
    }
  }

addCustomLearningSkill(skill: string) {
  const trimmedSkill = skill.trim();

  if (!trimmedSkill) return;

  const alreadySelected = this.selectedLearningSkills.some(
    item => item.toLowerCase() === trimmedSkill.toLowerCase()
  );

  if (!alreadySelected) {
    this.selectedLearningSkills = [
      ...this.selectedLearningSkills,
      trimmedSkill
    ];
  }
}

addCustomInterest(interest: string) {
  const trimmedInterest = interest.trim();

  if (!trimmedInterest) return;

  const alreadySelected = this.selectedInterests.some(
    item => item.toLowerCase() === trimmedInterest.toLowerCase()
  );

  if (!alreadySelected) {
    this.selectedInterests = [
      ...this.selectedInterests,
      trimmedInterest
    ];
  }
}

addCustomOfferedSkill(skill: string) {
  const trimmedSkill = skill.trim();

  if (!trimmedSkill) return;

  const alreadySelected = this.selectedOfferedSkills.some(
    item => item.toLowerCase() === trimmedSkill.toLowerCase()
  );

  if (!alreadySelected) {
    this.selectedOfferedSkills = [
      ...this.selectedOfferedSkills,
      trimmedSkill
    ];
  }
}

onSubmit() {
  console.log('Create Account button triggered');

  
  console.log('Form validity:', this.registerForm.valid);
  console.log('Form errors:', this.registerForm.errors);
  
  if (this.currentStep !== 3) {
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
  role: this.selectedRole,

  // skills and interest information
  current_skills: this.selectedCurrentSkills,
  skills_to_develop: this.selectedLearningSkills,
  interests: this.selectedInterests,
  offered_skills: this.selectedOfferedSkills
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

console.log('Skills and interests:', {
  current_skills: this.selectedCurrentSkills,
  skills_to_develop: this.selectedLearningSkills,
  interests: this.selectedInterests,
  skills_offered: this.selectedOfferedSkills
});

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
  
    // redirect to dashboard after successful registration

    // error handling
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
