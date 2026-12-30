
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type UserRole = 'Student' | 'Mentor' | 'Expert';
type UserStatus = 'Active' | 'Pending' | 'Suspended';

interface PlatformUser {
  id: number;
  name: string;
  initials: string;
  email: string;
  role: UserRole;
  joined: string;
  status: UserStatus;
}

@Component({
  selector: 'app-user-management',
  imports: [FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement {

  searchTerm = '';
  selectedRole = 'All';
  selectedStatus = 'All';

  users: PlatformUser[] = [
    {
      id: 1,
      name: 'Daniel Mwangi',
      initials: 'DM',
      email: 'daniel@example.com',
      role: 'Student',
      joined: 'Nov 20, 2026',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Grace Wanjiku',
      initials: 'GW',
      email: 'grace@example.com',
      role: 'Expert',
      joined: 'Nov 18, 2026',
      status: 'Active'
    },
    {
      id: 3,
      name: 'James Kamau',
      initials: 'JK',
      email: 'james@example.com',
      role: 'Mentor',
      joined: 'Nov 15, 2026',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Amina Hassan',
      initials: 'AH',
      email: 'amina@example.com',
      role: 'Expert',
      joined: 'Nov 26, 2026',
      status: 'Pending'
    },
    {
      id: 5,
      name: 'Peter Maina',
      initials: 'PM',
      email: 'peter@example.com',
      role: 'Mentor',
      joined: 'Nov 25, 2026',
      status: 'Pending'
    },
    {
      id: 6,
      name: 'Sarah Njeri',
      initials: 'SN',
      email: 'sarah@example.com',
      role: 'Student',
      joined: 'Nov 12, 2026',
      status: 'Suspended'
    }
  ];

  get filteredUsers(): PlatformUser[] {
    return this.users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesRole =
        this.selectedRole === 'All' ||
        user.role === this.selectedRole;

      const matchesStatus =
        this.selectedStatus === 'All' ||
        user.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  get totalUsers(): number {
    return this.users.length;
  }

  get activeUsers(): number {
    return this.users.filter(user => user.status === 'Active').length;
  }

  get pendingUsers(): number {
    return this.users.filter(user => user.status === 'Pending').length;
  }

  get suspendedUsers(): number {
    return this.users.filter(user => user.status === 'Suspended').length;
  }

}
