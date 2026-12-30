import { Component } from '@angular/core';
import { DiscoverFilters } from './components/discover-filters/discover-filters';
import {
  ProfileCard,
  Profile
} from './components/profile-card/profile-card';

@Component({
  selector: 'app-discover',
  imports: [DiscoverFilters, ProfileCard],
  templateUrl: './discover.html',
  styleUrl: './discover.css'
})
export class Discover {

  profiles: Profile[] = [

    {
      name: 'Daniel Mwangi',
      role: 'Mentor',
      headline: 'Software Engineer',
      description: 'Passionate about helping aspiring developers grow their skills and build successful careers in technology.',
      tags: ['Web Development', 'Software Engineering', 'Career Guidance'],
      location: 'Nairobi, Kenya',
      initials: 'DM'
    },

    {
      name: 'Grace Wanjiku',
      role: 'Expert',
      headline: 'Business Consultant',
      description: 'Helping entrepreneurs develop business strategies, strengthen leadership skills and turn ideas into opportunities.',
      tags: ['Entrepreneurship', 'Business Strategy', 'Leadership'],
      location: 'Nairobi, Kenya',
      initials: 'GW'
    },

    {
      name: 'Amina Hassan',
      role: 'Student',
      headline: 'Data Science Student',
      description: 'An aspiring data scientist interested in artificial intelligence, research and solving real-world problems.',
      tags: ['Artificial Intelligence', 'Data Science', 'Research'],
      location: 'Nairobi, Kenya',
      initials: 'AH'
    }

  ];

}