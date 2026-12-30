
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Mentor {
  name: string;
  initials: string;
  role: string;
  expertise: string;
  status: 'Active' | 'Pending';
}

interface LearningSession {
  title: string;
  mentor: string;
  date: string;
  time: string;
  type: string;
}

interface LearningActivity {
  title: string;
  description: string;
  category: string;
  progress: number;
}

@Component({
  selector: 'app-student-learning',
  imports: [RouterLink],
  templateUrl: './student-learning.html',
  styleUrl: './student-learning.css'
})
export class StudentLearning {

  // Learning summary
  summary = {
    activeMentorships: 4,
    upcomingSessions: 3,
    learningActivities: 8,
    completedSessions: 12
  };

  // Mentors and experts
  mentors: Mentor[] = [
    {
      name: 'Daniel Mwangi',
      initials: 'DM',
      role: 'Mentor',
      expertise: 'Software Engineering',
      status: 'Active'
    },
    {
      name: 'Grace Wanjiku',
      initials: 'GW',
      role: 'Expert',
      expertise: 'Business Strategy',
      status: 'Active'
    },
    {
      name: 'Peter Kamau',
      initials: 'PK',
      role: 'Mentor',
      expertise: 'Data Science',
      status: 'Active'
    },
    {
      name: 'Amina Hassan',
      initials: 'AH',
      role: 'Expert',
      expertise: 'Artificial Intelligence',
      status: 'Pending'
    }
  ];

  // Upcoming sessions
  upcomingSessions: LearningSession[] = [
    {
      title: 'Web Development',
      mentor: 'Daniel Mwangi',
      date: 'Dec 02, 2026',
      time: '10:00 AM',
      type: 'Mentorship'
    },
    {
      title: 'Business Strategy',
      mentor: 'Grace Wanjiku',
      date: 'Dec 05, 2026',
      time: '02:00 PM',
      type: 'Expert Consultation'
    },
    {
      title: 'Python Programming',
      mentor: 'Peter Kamau',
      date: 'Dec 09, 2026',
      time: '11:00 AM',
      type: 'Mentorship'
    }
  ];

  // Learning activities
  activities: LearningActivity[] = [
    {
      title: 'Web Development Fundamentals',
      description: 'Building a strong foundation in web technologies.',
      category: 'Software Development',
      progress: 75
    },
    {
      title: 'Introduction to Artificial Intelligence',
      description: 'Understanding AI concepts and practical applications.',
      category: 'Artificial Intelligence',
      progress: 45
    },
    {
      title: 'Python Programming',
      description: 'Improving programming skills through practical exercises.',
      category: 'Programming',
      progress: 90
    }
  ];

}
