
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-settings',
  imports: [FormsModule],
  templateUrl: './admin-settings.html',
  styleUrl: './admin-settings.css'
})
export class AdminSettings {

  // General Settings
  platformName = 'MentorConnect';
  platformDescription =
    'A platform connecting students with mentors and experienced experts.';
  contactEmail = 'support@mentorconnect.com';

  // User Management Settings
  allowRegistration = true;
  requireApproval = true;
  allowStudentRegistration = true;
  allowMentorRegistration = true;
  allowExpertRegistration = true;

  // Notification Settings
  emailNotifications = true;
  newRegistrationAlerts = true;
  applicationAlerts = true;
  sessionAlerts = false;

  // Security Settings
  enforceStrongPasswords = true;
  sessionTimeout = 30;
  maxLoginAttempts = 5;

  // Maintenance Settings
  maintenanceMode = false;

  savedMessage = '';

  saveChanges(): void {
    // Frontend demonstration only.
    this.savedMessage = 'Your settings have been saved successfully.';

    setTimeout(() => {
      this.savedMessage = '';
    }, 4000);
  }
}
