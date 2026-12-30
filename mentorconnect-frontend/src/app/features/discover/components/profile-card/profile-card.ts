import { Component, Input } from '@angular/core';

export interface Profile {
  name: string;
  role: 'Student' | 'Mentor' | 'Expert';
  headline: string;
  description: string;
  tags: string[];
  location: string;
  initials: string;
}

@Component({
  selector: 'app-profile-card',
  imports: [],
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css'
})
export class ProfileCard {

  @Input({ required: true }) profile!: Profile;

}