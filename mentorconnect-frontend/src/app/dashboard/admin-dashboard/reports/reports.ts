
import { Component } from '@angular/core';

interface ReportStat {
  title: string;
  value: string;
  description: string;
  icon: string;
}

interface Activity {
  name: string;
  action: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

  stats: ReportStat[] = [
    {
      title: 'Total Users',
      value: '1,250',
      description: 'Registered platform users',
      icon: 'users'
    },
    {
      title: 'Active Mentorships',
      value: '186',
      description: 'Ongoing mentorship connections',
      icon: 'handshake'
    },
    {
      title: 'Total Sessions',
      value: '342',
      description: 'Sessions recorded',
      icon: 'calendar'
    },
    {
      title: 'Completion Rate',
      value: '87%',
      description: 'Sessions successfully completed',
      icon: 'chart'
    }
  ];

  userDistribution = [
    { role: 'Students', count: 820, percentage: 66 },
    { role: 'Mentors', count: 280, percentage: 22 },
    { role: 'Experts', count: 150, percentage: 12 }
  ];

  sessionStatistics = [
    { status: 'Completed', count: 298, percentage: 87 },
    { status: 'Upcoming', count: 28, percentage: 8 },
    { status: 'Cancelled', count: 16, percentage: 5 }
  ];

  monthlyGrowth = [
    { month: 'Jun', users: 420 },
    { month: 'Jul', users: 510 },
    { month: 'Aug', users: 590 },
    { month: 'Sep', users: 720 },
    { month: 'Oct', users: 910 },
    { month: 'Nov', users: 1250 }
  ];

  recentActivities: Activity[] = [
    {
      name: 'Daniel Mwangi',
      action: 'Registered as a Student',
      date: 'Nov 28, 2026',
      category: 'Registration'
    },
    {
      name: 'Grace Wanjiku',
      action: 'Completed an expert consultation',
      date: 'Nov 27, 2026',
      category: 'Session'
    },
    {
      name: 'James Kamau',
      action: 'Received a new mentorship request',
      date: 'Nov 27, 2026',
      category: 'Mentorship'
    },
    {
      name: 'Amina Hassan',
      action: 'Submitted an Expert application',
      date: 'Nov 26, 2026',
      category: 'Approval'
    }
  ];

  get maxMonthlyUsers(): number {
    return Math.max(...this.monthlyGrowth.map(item => item.users));
  }

  printReport(): void {
  window.print();
}
}
