
import { Component } from '@angular/core';

type UserRole = 'mentor' | 'expert';
type SessionStatus = 'Confirmed' | 'Pending' | 'Completed';

interface Session {
  id: number;
  title: string;
  participant: string;
  initials: string;
  date: string;
  time: string;
  duration: string;
  status: SessionStatus;
  type: string;
}

@Component({
  selector: 'app-sessions',
  imports: [],
  templateUrl: './sessions.html',
  styleUrl: './sessions.css'
})
export class Sessions {

  // Temporary role for testing.
  role: UserRole = 'expert';

  get roleLabel(): string {
    return this.role === 'mentor' ? 'Mentorship' : 'Expert Consultation';
  }

  get participantLabel(): string {
    return this.role === 'mentor' ? 'Mentee' : 'Connection';
  }

  summary = {
    upcoming: 8,
    pending: 4,
    completed: 15
  };

  upcomingSessions: Session[] = [
    {
      id: 1,
      title: 'Web Development Mentorship',
      participant: 'James Kamau',
      initials: 'JK',
      date: 'Dec 02, 2026',
      time: '10:00 AM',
      duration: '60 minutes',
      status: 'Confirmed',
      type: 'One-on-one'
    },
    {
      id: 2,
      title: 'Career Development',
      participant: 'Mary Achieng',
      initials: 'MA',
      date: 'Dec 05, 2026',
      time: '02:00 PM',
      duration: '45 minutes',
      status: 'Pending',
      type: 'One-on-one'
    },
    {
      id: 3,
      title: 'Python Programming',
      participant: 'Brian Otieno',
      initials: 'BO',
      date: 'Dec 09, 2026',
      time: '11:00 AM',
      duration: '60 minutes',
      status: 'Confirmed',
      type: 'One-on-one'
    }
  ];

  pendingRequests: Session[] = [
    {
      id: 4,
      title: 'Introduction to Artificial Intelligence',
      participant: 'Sarah Njeri',
      initials: 'SN',
      date: 'Dec 10, 2026',
      time: '03:00 PM',
      duration: '60 minutes',
      status: 'Pending',
      type: 'One-on-one'
    },
    {
      id: 5,
      title: 'Technology Career Guidance',
      participant: 'Peter Maina',
      initials: 'PM',
      date: 'Dec 12, 2026',
      time: '01:00 PM',
      duration: '45 minutes',
      status: 'Pending',
      type: 'One-on-one'
    }
  ];

  completedSessions: Session[] = [
    {
      id: 6,
      title: 'Introduction to Web Development',
      participant: 'James Kamau',
      initials: 'JK',
      date: 'Nov 18, 2026',
      time: '10:00 AM',
      duration: '60 minutes',
      status: 'Completed',
      type: 'One-on-one'
    },
    {
      id: 7,
      title: 'Professional Growth',
      participant: 'Mary Achieng',
      initials: 'MA',
      date: 'Nov 20, 2026',
      time: '02:00 PM',
      duration: '45 minutes',
      status: 'Completed',
      type: 'One-on-one'
    }
  ];

  acceptRequest(id: number): void {
    const request = this.pendingRequests.find(item => item.id === id);

    if (!request) return;

    request.status = 'Confirmed';
    this.upcomingSessions.push(request);
    this.pendingRequests = this.pendingRequests.filter(
      item => item.id !== id
    );

    this.summary.pending--;
  }

  declineRequest(id: number): void {
    this.pendingRequests = this.pendingRequests.filter(
      item => item.id !== id
    );

    this.summary.pending--;
  }

}
