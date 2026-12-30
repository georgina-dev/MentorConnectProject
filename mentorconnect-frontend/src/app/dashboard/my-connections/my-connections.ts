
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type ConnectionRole = 'Mentor' | 'Expert' | 'Student';

interface Connection {
  id: number;
  name: string;
  initials: string;
  role: ConnectionRole;
  profession: string;
  organisation: string;
  connectedSince: string;
}

@Component({
  selector: 'app-my-connections',
  imports: [FormsModule],
  templateUrl: './my-connections.html',
  styleUrl: './my-connections.css'
})
export class MyConnections implements OnInit {

  constructor(private router: Router) {}

  role: 'Student' | 'Expert' = 'Student';

  searchTerm = '';
  selectedRole = 'All';

  connections: Connection[] = [];

  ngOnInit(): void {
    // Determine whether the page belongs to a Student or Expert.
    this.role = this.router.url.includes('/expert/')
      ? 'Expert'
      : 'Student';

    this.loadConnections();
  }

  loadConnections(): void {

    const sampleConnections: Connection[] = [
      {
        id: 1,
        name: 'Daniel Mwangi',
        initials: 'DM',
        role: 'Mentor',
        profession: 'Software Engineer',
        organisation: 'Safaricom PLC',
        connectedSince: 'November 2026'
      },
      {
        id: 2,
        name: 'Grace Wanjiku',
        initials: 'GW',
        role: 'Expert',
        profession: 'Data Scientist',
        organisation: 'Microsoft',
        connectedSince: 'November 2026'
      },
      {
        id: 3,
        name: 'Peter Kamau',
        initials: 'PK',
        role: 'Mentor',
        profession: 'Business Analyst',
        organisation: 'KPMG Kenya',
        connectedSince: 'October 2026'
      },
      {
        id: 4,
        name: 'Amina Hassan',
        initials: 'AH',
        role: 'Expert',
        profession: 'Cybersecurity Specialist',
        organisation: 'Independent Consultant',
        connectedSince: 'October 2026'
      },
      {
        id: 5,
        name: 'James Kamau',
        initials: 'JK',
        role: 'Student',
        profession: 'Computer Science Student',
        organisation: 'University of Nairobi',
        connectedSince: 'November 2026'
      },
      {
        id: 6,
        name: 'Sarah Njeri',
        initials: 'SN',
        role: 'Student',
        profession: 'Information Technology Student',
        organisation: 'Kenyatta University',
        connectedSince: 'December 2026'
      }
    ];

    // Students see mentors and experts.
    // Experts see students seeking professional guidance.
    this.connections = this.role === 'Student'
      ? sampleConnections.filter(
          connection => connection.role === 'Mentor' ||
                        connection.role === 'Expert'
        )
      : sampleConnections.filter(
          connection => connection.role === 'Student'
        );
  }

  get filteredConnections(): Connection[] {
    return this.connections.filter(connection => {

      const matchesSearch =
        connection.name.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        ) ||
        connection.profession.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        ) ||
        connection.organisation.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        );

      const matchesRole =
        this.selectedRole === 'All' ||
        connection.role === this.selectedRole;

      return matchesSearch && matchesRole;
    });
  }

  get totalConnections(): number {
    return this.connections.length;
  }

  get mentorCount(): number {
    return this.connections.filter(
      connection => connection.role === 'Mentor'
    ).length;
  }

  get expertCount(): number {
    return this.connections.filter(
      connection => connection.role === 'Expert'
    ).length;
  }

  messageConnection(connection: Connection): void {
    this.router.navigate(['/dashboard/messages'], {
      queryParams: { userId: connection.id }
    });
  }

  viewProfile(connection: Connection): void {
    this.router.navigate(['/dashboard/profile'], {
      queryParams: { userId: connection.id }
    });
  }

  discoverPeople(): void {
    this.router.navigate(['/dashboard/discover']);
  }
}
