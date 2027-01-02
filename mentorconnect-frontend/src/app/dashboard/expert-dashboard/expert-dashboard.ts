import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-expert-dashboard',
  styleUrl: './expert-dashboard.css',
  templateUrl: './expert-dashboard.html',
})
export class ExpertDashboard {
  private authService = inject(AuthService);
  expertName = signal('Expert');

  ngOnInit(): void {

    console.log('Expert dashboard initialized.');

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.expertName.set(`${user.first_name} ${user.last_name}`.trim() || user.username);

        console.log('Authenticated user:', user);
      },
      error: (error) => {
        console.error('Failed to retrieve user:', error);
      }
    });

  }
}
