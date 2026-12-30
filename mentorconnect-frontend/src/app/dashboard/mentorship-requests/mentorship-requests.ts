import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

type RequestStatus = 'Pending' | 'Accepted' | 'Declined';

interface MentorshipRequest {
  id: number;
  name: string;
  initials: string;
  programme: string;
  institution: string;
  interest: string;
  requestDate: string;
  message: string;
  status: RequestStatus;
}

@Component({
  selector: 'app-mentorship-requests',
  imports: [CommonModule, FormsModule],
  templateUrl: './mentorship-requests.html',
  styleUrl: './mentorship-requests.css'
})
export class MentorshipRequests {

  searchTerm = '';
  selectedStatus = 'All';

  requests: MentorshipRequest[] = [
    {
      id: 1,
      name: 'James Kamau',
      initials: 'JK',
      programme: 'Computer Science',
      institution: 'University of Nairobi',
      interest: 'Software Development',
      requestDate: 'December 20, 2026',
      message: 'I would appreciate guidance on becoming a professional software developer and preparing for opportunities in the technology industry.',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Mary Achieng',
      initials: 'MA',
      programme: 'Information Technology',
      institution: 'Kenyatta University',
      interest: 'Cybersecurity',
      requestDate: 'December 22, 2026',
      message: 'I am interested in cybersecurity and would love guidance on building practical skills and planning my career.',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Brian Otieno',
      initials: 'BO',
      programme: 'Software Engineering',
      institution: 'Strathmore University',
      interest: 'Web Development',
      requestDate: 'December 18, 2026',
      message: 'I would like to improve my web development skills and learn more about working on real-world projects.',
      status: 'Accepted'
    },
    {
      id: 4,
      name: 'Sarah Njeri',
      initials: 'SN',
      programme: 'Business Information Technology',
      institution: 'Jomo Kenyatta University',
      interest: 'Technology and Business',
      requestDate: 'December 15, 2026',
      message: 'I am looking for mentorship on combining technology and business skills to build a meaningful career.',
      status: 'Declined'
    }
  ];

  get filteredRequests(): MentorshipRequest[] {
    return this.requests.filter(request => {

      const matchesSearch =
        request.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        request.programme.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        request.institution.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'All' ||
        request.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get pendingCount(): number {
    return this.requests.filter(r => r.status === 'Pending').length;
  }

  get acceptedCount(): number {
    return this.requests.filter(r => r.status === 'Accepted').length;
  }

  get declinedCount(): number {
    return this.requests.filter(r => r.status === 'Declined').length;
  }

  acceptRequest(request: MentorshipRequest): void {
    request.status = 'Accepted';
  }

  declineRequest(request: MentorshipRequest): void {
    request.status = 'Declined';
  }

}
