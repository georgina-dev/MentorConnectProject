
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';

interface AdminStat {
  title: string;
  value: number;
  description: string;
  icon: string;
}

interface RecentActivity {
  user: string;
  initials: string;
  action: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  // Overview statistics
  stats: AdminStat[] = [
    {
      title: 'Total Users',
      value: 1250,
      description: 'Registered platform users',
      icon: 'users'
    },
    {
      title: 'Students',
      value: 820,
      description: 'Registered students',
      icon: 'graduation-cap'
    },
    {
      title: 'Mentors',
      value: 280,
      description: 'Registered mentors',
      icon: 'user-check'
    },
    {
      title: 'Experts',
      value: 150,
      description: 'Registered experts',
      icon: 'award'
    },
    {
      title: 'Active Sessions',
      value: 64,
      description: 'Ongoing platform sessions',
      icon: 'calendar'
    }
  ];

  // Recent platform activity
  recentActivities: RecentActivity[] = [
    {
      user: 'Daniel Mwangi',
      initials: 'DM',
      action: 'Registered as a Student',
      date: 'Today, 10:30 AM',
      category: 'Registration'
    },
    {
      user: 'Grace Wanjiku',
      initials: 'GW',
      action: 'Updated her Expert profile',
      date: 'Today, 9:15 AM',
      category: 'Profile Update'
    },
    {
      user: 'James Kamau',
      initials: 'JK',
      action: 'Completed a mentorship session',
      date: 'Yesterday, 3:45 PM',
      category: 'Session'
    },
    {
      user: 'Amina Hassan',
      initials: 'AH',
      action: 'Submitted an Expert application',
      date: 'Yesterday, 11:20 AM',
      category: 'Approval'
    }
  ];

  // Pending administrative tasks
  pendingApprovals = [
    {
      name: 'Amina Hassan',
      role: 'Expert',
      submitted: 'Nov 26, 2026'
    },
    {
      name: 'Peter Maina',
      role: 'Mentor',
      submitted: 'Nov 25, 2026'
    },
    {
      name: 'Sarah Njeri',
      role: 'Expert',
      submitted: 'Nov 24, 2026'
    }
  ];

}
