
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type SettingsSection =
  | 'account'
  | 'privacy'
  | 'notifications'
  | 'security'
  | 'danger';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  activeSection: SettingsSection = 'account';

  // Account settings
  account = {
    username: 'jane_mwangi',
    email: 'jane@example.com'
  };

  // Privacy settings
  privacy = {
    profileVisibility: 'everyone',
    allowMessages: true,
    showEmail: false
  };

  // Notification preferences
  notifications = {
    messages: true,
    connectionRequests: true,
    sessionReminders: true,
    platformUpdates: false
  };

  // Security settings
  security = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  selectSection(section: SettingsSection): void {
    this.activeSection = section;
  }

}
