import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-mentor-dashboard',
  styleUrl: './mentor-dashboard.css',
  templateUrl: './mentor-dashboard.html',
})
export class MentorDashboard {
  private authService = inject(AuthService);
  mentorName = signal('Mentor');

  ngOnInit(): void {

    console.log('Mentor dashboard initialized.');

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.mentorName.set(`${user.first_name} ${user.last_name}`.trim() || user.username);

        console.log('Authenticated user:', user);
      },
      error: (error) => {
        console.error('Failed to retrieve user:', error);
      }
    });

  }
}
