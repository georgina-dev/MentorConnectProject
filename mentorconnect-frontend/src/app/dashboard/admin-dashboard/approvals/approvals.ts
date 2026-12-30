
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ApplicationRole = 'Mentor' | 'Expert';
type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

interface Application {
  id: number;
  name: string;
  initials: string;
  email: string;
  role: ApplicationRole;
  expertise: string;
  experience: string;
  submitted: string;
  status: ApplicationStatus;
}

@Component({
  selector: 'app-approvals',
  imports: [FormsModule],
  templateUrl: './approvals.html',
  styleUrl: './approvals.css'
})
export class Approvals {

  selectedStatus = 'All';

  applications: Application[] = [
    {
      id: 1,
      name: 'Amina Hassan',
      initials: 'AH',
      email: 'amina@example.com',
      role: 'Expert',
      expertise: 'Artificial Intelligence',
      experience: '8 years',
      submitted: 'Nov 26, 2026',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Peter Maina',
      initials: 'PM',
      email: 'peter@example.com',
      role: 'Mentor',
      expertise: 'Software Development',
      experience: '5 years',
      submitted: 'Nov 25, 2026',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Sarah Njeri',
      initials: 'SN',
      email: 'sarah@example.com',
      role: 'Expert',
      expertise: 'Data Science',
      experience: '10 years',
      submitted: 'Nov 24, 2026',
      status: 'Approved'
    },
    {
      id: 4,
      name: 'Brian Otieno',
      initials: 'BO',
      email: 'brian@example.com',
      role: 'Mentor',
      expertise: 'Web Development',
      experience: '4 years',
      submitted: 'Nov 22, 2026',
      status: 'Rejected'
    }
  ];

  get filteredApplications(): Application[] {
    if (this.selectedStatus === 'All') {
      return this.applications;
    }

    return this.applications.filter(
      application => application.status === this.selectedStatus
    );
  }

  get pendingCount(): number {
    return this.applications.filter(
      application => application.status === 'Pending'
    ).length;
  }

  get approvedCount(): number {
    return this.applications.filter(
      application => application.status === 'Approved'
    ).length;
  }

  get rejectedCount(): number {
    return this.applications.filter(
      application => application.status === 'Rejected'
    ).length;
  }

  approveApplication(id: number): void {
    this.applications = this.applications.map(application =>
      application.id === id
        ? { ...application, status: 'Approved' }
        : application
    );
  }

  rejectApplication(id: number): void {
    this.applications = this.applications.map(application =>
      application.id === id
        ? { ...application, status: 'Rejected' }
        : application
    );
  }
}
