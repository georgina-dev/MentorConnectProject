import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-student-dashboard',
  styleUrl: './student-dashboard.css',
  templateUrl: './student-dashboard.html',
})
export class StudentDashboard implements OnInit {

  private authService = inject(AuthService);
  studentName = signal('Student');

  ngOnInit(): void {

    console.log('Student dashboard initialized.');

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.studentName.set(`${user.first_name} ${user.last_name}`.trim() || user.username);

        console.log('Authenticated user:', user);
      },
      error: (error) => {
        console.error('Failed to retrieve user:', error);
      }
    });

  }
}