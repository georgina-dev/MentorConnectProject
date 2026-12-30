
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type UserRole = 'student' | 'mentor' | 'expert';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  // Temporary role for testing
  role: UserRole = 'student';

  // General profile information
  name = 'Jane Mwangi';
  location = 'Nairobi, Kenya';
  about = 'I am passionate about technology, continuous learning and sharing knowledge. I enjoy exploring new ideas, solving problems and connecting with people who inspire growth.';

  // Student information
  student = {
    headline: 'Computer Science Student | Aspiring Software Developer',
    institution: 'University Name',
    programme: 'Bachelor of Science in Computer Science',
    studyLevel: 'Undergraduate',
    interests: [
      'Web Development',
      'Artificial Intelligence',
      'Python',
      'Software Engineering',
      'Research'
    ]
  };

  // Mentor information
  mentor = {
    headline: 'Software Engineer | Technology Mentor',
    profession: 'Software Engineer',
    organisation: 'Technology Company',
    experience: '5 years',
    expertise: [
      'Web Development',
      'Career Guidance',
      'Software Engineering',
      'Technical Leadership'
    ]
  };

  // Expert information
  expert = {
    headline: 'Business Consultant | Industry Expert',
    expertiseArea: 'Business Strategy',
    specialisation: 'Entrepreneurship and Leadership',
    experience: '10 years',
    expertise: [
      'Business Strategy',
      'Entrepreneurship',
      'Leadership',
      'Business Development'
    ]
  };

  get roleLabel(): string {
    return this.role.charAt(0).toUpperCase() + this.role.slice(1);
  }

  // edits the form data based on the role
  // Controls the edit modal
isEditModalOpen = false;

// Temporary editing fields
editForm = {
  name: '',
  location: '',
  about: '',
  headline: '',

  institution: '',
  programme: '',
  studyLevel: '',
  studentInterests: '',

  profession: '',
  organisation: '',
  mentorExperience: '',
  mentorExpertise: '',

  expertiseArea: '',
  specialisation: '',
  expertExperience: '',
  expertExpertise: ''
};

openEditProfile(): void {

  this.editForm = {
    name: this.name,
    location: this.location,
    about: this.about,

    headline:
      this.role === 'student' ? this.student.headline :
      this.role === 'mentor' ? this.mentor.headline :
      this.expert.headline,

    institution: this.student.institution,
    programme: this.student.programme,
    studyLevel: this.student.studyLevel,
    studentInterests: this.student.interests.join(', '),

    profession: this.mentor.profession,
    organisation: this.mentor.organisation,
    mentorExperience: this.mentor.experience,
    mentorExpertise: this.mentor.expertise.join(', '),

    expertiseArea: this.expert.expertiseArea,
    specialisation: this.expert.specialisation,
    expertExperience: this.expert.experience,
    expertExpertise: this.expert.expertise.join(', ')
  };

  this.isEditModalOpen = true;
}

closeEditProfile(): void {
  this.isEditModalOpen = false;
}

saveProfile(): void {

  this.name = this.editForm.name;
  this.location = this.editForm.location;
  this.about = this.editForm.about;

  if (this.role === 'student') {
    this.student.headline = this.editForm.headline;
    this.student.institution = this.editForm.institution;
    this.student.programme = this.editForm.programme;
    this.student.studyLevel = this.editForm.studyLevel;

    this.student.interests = this.editForm.studentInterests
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  }

  if (this.role === 'mentor') {
    this.mentor.headline = this.editForm.headline;
    this.mentor.profession = this.editForm.profession;
    this.mentor.organisation = this.editForm.organisation;
    this.mentor.experience = this.editForm.mentorExperience;

    this.mentor.expertise = this.editForm.mentorExpertise
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  }

  if (this.role === 'expert') {
    this.expert.headline = this.editForm.headline;
    this.expert.expertiseArea = this.editForm.expertiseArea;
    this.expert.specialisation = this.editForm.specialisation;
    this.expert.experience = this.editForm.expertExperience;

    this.expert.expertise = this.editForm.expertExpertise
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  }

  this.isEditModalOpen = false;
}

}
