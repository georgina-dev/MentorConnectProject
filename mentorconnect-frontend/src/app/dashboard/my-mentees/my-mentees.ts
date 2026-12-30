
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type MentorshipStatus = 'Active' | 'Completed';

interface Mentee {
  id: number;
  name: string;
  initials: string;
  programme: string;
  institution: string;
  status: MentorshipStatus;
  progress: number;
  sessionsCompleted: number;
  nextSession: string;
}

@Component({
  selector: 'app-my-mentees',
  imports: [FormsModule],
  templateUrl: './my-mentees.html',
  styleUrl: './my-mentees.css'
})
export class MyMentees {

  constructor(private router: Router) {}

  searchTerm = '';
  selectedStatus = 'All';

  mentees: Mentee[] = [
    {
      id: 1,
      name: 'James Kamau',
      initials: 'JK',
      programme: 'Computer Science',
      institution: 'University of Nairobi',
      status: 'Active',
      progress: 75,
      sessionsCompleted: 6,
      nextSession: 'Jan 05, 2027'
    },
    {
      id: 2,
      name: 'Mary Achieng',
      initials: 'MA',
      programme: 'Information Technology',
      institution: 'Kenyatta University',
      status: 'Active',
      progress: 50,
      sessionsCompleted: 4,
      nextSession: 'Jan 07, 2027'
    },
    {
      id: 3,
      name: 'Brian Otieno',
      initials: 'BO',
      programme: 'Software Engineering',
      institution: 'Strathmore University',
      status: 'Active',
      progress: 30,
      sessionsCompleted: 2,
      nextSession: 'Jan 10, 2027'
    },
    {
      id: 4,
      name: 'Sarah Njeri',
      initials: 'SN',
      programme: 'Business Information Technology',
      institution: 'Jomo Kenyatta University',
      status: 'Completed',
      progress: 100,
      sessionsCompleted: 8,
      nextSession: 'Completed'
    }
  ];

  get filteredMentees(): Mentee[] {
    return this.mentees.filter(mentee => {

      const matchesSearch =
        mentee.name.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        ) ||
        mentee.programme.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        ) ||
        mentee.institution.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        );

      const matchesStatus =
        this.selectedStatus === 'All' ||
        mentee.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get totalMentees(): number {
    return this.mentees.length;
  }

  get activeMentorships(): number {
    return this.mentees.filter(
      mentee => mentee.status === 'Active'
    ).length;
  }

  get completedMentorships(): number {
    return this.mentees.filter(
      mentee => mentee.status === 'Completed'
    ).length;
  }

  viewRequests(): void {
    this.router.navigate(['/dashboard/mentor/requests']);
  }

  messageMentee(mentee: Mentee): void {
    this.router.navigate(['/dashboard/messages'], {
      queryParams: { userId: mentee.id }
    });
  }

  viewMenteeProfile(mentee: Mentee): void {
    this.router.navigate(['/dashboard/profile'], {
      queryParams: { userId: mentee.id }
    });
  }
}
