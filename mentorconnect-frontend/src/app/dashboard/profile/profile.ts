
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth';

type UserRole = 'student' | 'mentor' | 'expert';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  constructor(private authService: AuthService) {}

  ngOnInit() :void {
    this.loadProfile();
  }

  // Temporary role for testing
  role: UserRole = 'student';

  // General profile information
  name = '';
  location = '';
  about = '';
  memberSince = '';

  // Skills and interests
  currentSkills: string[] = [];
  skillsToDevelop: string[] = [];
  interests: string[] = [];
  skillsOffered: string[] = [];

  // Student information
  student = {
    institution: '',
    programme: '',
    studyLevel: '',
    interests: [] as string[]
  };

  // Mentor information
  mentor = {
    profession: '',
    organisation: '',
    experience: '',
    expertise: [] as string[],
    areasOfExpertise: [] as string[]
  };

  // Expert information
  expert = {
    expertiseArea: '',
    specialisation: '',
    experience: '',
    expertise: [] as string[]
  };

  get roleLabel(): string {
    return this.role.charAt(0).toUpperCase() + this.role.slice(1);
  }

  loadProfile(): void {

    this.authService.getCurrentUser().subscribe({
      next: (user) => {

        // General user information
        this.name = `${user.first_name} ${user.last_name}`.trim();
        this.role = user.role.toLowerCase() as UserRole;

        // skills and interests
        this.currentSkills = user.current_skills || [];
        this.skillsToDevelop = user.skills_to_develop || [];
        this.interests = user.interests || [];
        this.skillsOffered = user.skillsOffered || [];

        // Shared profile information
        if (user.common_profile) {
          this.location = user.common_profile.location;
          this.about = user.common_profile.about;
        }

        // Student information
        if (user.student_profile) {
          this.student.institution = user.student_profile.institution;
          this.student.programme = user.student_profile.programme;
          this.student.studyLevel = user.student_profile.study_level;
        }

        // Mentor information
        if (user.mentor_profile) {
          this.mentor.profession = user.mentor_profile.profession;
          this.mentor.organisation = user.mentor_profile.organisation;
          this.mentor.experience = `${user.mentor_profile.years_experience} years`;
          this.mentor.areasOfExpertise = user.mentor_profile.areas_of_expertise
            ? user.mentor_profile.areas_of_expertise
                .split(',')
                .map((item: string) => item.trim())
                .filter((item: string) => item.length > 0)
            : [];
        }

        // Expert information
        if (user.expert_profile) {
          this.expert.expertiseArea = user.expert_profile.expertise_area;
          this.expert.specialisation = user.expert_profile.specialisation;
          this.expert.experience = `${user.expert_profile.years_experience} years`;
        }

        this.memberSince = user.date_created
          ? new Date(user.date_created).toLocaleDateString('en', {
              month: 'long',
              year: 'numeric'
            })
          : '';

      },
      error: (error) => {
        console.error('Unable to load profile:', error);
      }
    });

  }

  // edits the form data based on the role
  // Controls the edit modal
isEditModalOpen = false;

// Temporary editing fields
editForm = {
  name: '',
  location: '',
  about: '',

  institution: '',
  programme: '',
  studyLevel: '',
  studentInterests: '',

  profession: '',
  organisation: '',
  mentorExperience: '',
  mentorAreasOfExpertise: '',

  expertiseArea: '',
  specialisation: '',
  expertExperience: '',
  
  currentSkills: '',
  skillsToDevelop: '',
  interests: '',
  skillsOffered: ''
};

openEditProfile(): void {

  this.editForm = {
    name: this.name,
    location: this.location,
    about: this.about,

    institution: this.student.institution,
    programme: this.student.programme,
    studyLevel: this.student.studyLevel,
    studentInterests: this.student.interests.join(', '),

    profession: this.mentor.profession,
    organisation: this.mentor.organisation,
    mentorExperience: this.mentor.experience.replace(' years', ''),
    mentorAreasOfExpertise: this.mentor.areasOfExpertise.join(','),

    expertiseArea: this.expert.expertiseArea,
    specialisation: this.expert.specialisation,
    expertExperience: this.expert.experience.replace(' years', ''),

    currentSkills: this.currentSkills.join(', '),
    skillsToDevelop: this.skillsToDevelop.join(', '),
    interests: this.interests.join(', '),
    skillsOffered: this.skillsOffered.join(', ')
  };

  this.isEditModalOpen = true;
}

closeEditProfile(): void {
  this.isEditModalOpen = false;
}

saveProfile(): void {

  const profileData: any = {
    first_name: this.editForm.name.trim().split(' ')[0],
    last_name: this.editForm.name.trim().split(' ').slice(1).join(' '),

    location: this.editForm.location,
    about: this.editForm.about,

    current_skills: this.editForm.currentSkills
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0),

    skills_to_develop: this.editForm.skillsToDevelop
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0),

    interests: this.editForm.interests
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0),

    skills_offered: this.editForm.skillsOffered
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0)
  };

  if (this.role === 'student') {
    profileData.institution = this.editForm.institution;
    profileData.programme = this.editForm.programme;
    profileData.study_level = this.editForm.studyLevel;
  }

  if (this.role === 'mentor') {
    profileData.profession = this.editForm.profession;
    profileData.organisation = this.editForm.organisation;
    profileData.years_experience = Number(this.editForm.mentorExperience);
    profileData.areas_of_expertise = this.editForm.mentorAreasOfExpertise;
  }

  if (this.role === 'expert') {
    profileData.expertise_area = this.editForm.expertiseArea;
    profileData.specialisation = this.editForm.specialisation;
    profileData.years_experience = Number(this.editForm.expertExperience);
  }

  this.authService.updateProfile(profileData).subscribe({
  next: () => {
    this.isEditModalOpen = false;
    this.loadProfile();
    console.log('Profile updated successfully.');
  },
  error: (error) => {
    console.error('Profile update failed:', error);
  }
  });
}

}
