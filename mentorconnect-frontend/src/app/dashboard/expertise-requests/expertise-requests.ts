import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type RequestStatus = 'Pending' | 'Accepted' | 'Declined';

interface ExpertiseRequest {
  id: number;
  name: string;
  initials: string;
  profession: string;
  institution: string;
  expertiseArea: string;
  requestDate: string;
  message: string;
  status: RequestStatus;
}

@Component({
  selector: 'app-expertise-requests',
  imports: [CommonModule, FormsModule],
  templateUrl: './expertise-requests.html',
  styleUrl: './expertise-requests.css'
})
export class ExpertiseRequests {

  searchTerm = '';
  selectedStatus = 'All';

  requests: ExpertiseRequest[] = [
    {
      id: 1,
      name: 'James Kamau',
      initials: 'JK',
      profession: 'Computer Science Student',
      institution: 'University of Nairobi',
      expertiseArea: 'Artificial Intelligence',
      requestDate: 'December 21, 2026',
      message: 'I would appreciate expert guidance on artificial intelligence, particularly how to begin developing practical machine learning projects.',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Mary Achieng',
      initials: 'MA',
      profession: 'IT Student',
      institution: 'Kenyatta University',
      expertiseArea: 'Cybersecurity',
      requestDate: 'December 23, 2026',
      message: 'I am interested in cybersecurity and would love professional advice on industry certifications, practical skills and career opportunities.',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Brian Otieno',
      initials: 'BO',
      profession: 'Software Developer',
      institution: 'Independent Professional',
      expertiseArea: 'Data Science',
      requestDate: 'December 18, 2026',
      message: 'I would like to deepen my understanding of data science and learn how to apply analytical techniques to real-world problems.',
      status: 'Accepted'
    },
    {
      id: 4,
      name: 'Sarah Njeri',
      initials: 'SN',
      profession: 'Business Information Technology Student',
      institution: 'JKUAT',
      expertiseArea: 'Technology Innovation',
      requestDate: 'December 16, 2026',
      message: 'I am exploring technology innovation and would value professional insight into turning ideas into practical solutions.',
      status: 'Declined'
    }
  ];

  get filteredRequests(): ExpertiseRequest[] {
    return this.requests.filter(request => {

      const matchesSearch =
        request.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        request.profession.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        request.institution.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        request.expertiseArea.toLowerCase().includes(this.searchTerm.toLowerCase());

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

  acceptRequest(request: ExpertiseRequest): void {
    request.status = 'Accepted';
  }

  declineRequest(request: ExpertiseRequest): void {
    request.status = 'Declined';
  }

}
