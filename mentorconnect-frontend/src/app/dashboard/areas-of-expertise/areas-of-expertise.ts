import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ExpertiseArea {
  id: number;
  title: string;
  category: string;
  description: string;
  skills: string[];
}

@Component({
  selector: 'app-areas-of-expertise',
  imports: [CommonModule, FormsModule],
  templateUrl: './areas-of-expertise.html',
  styleUrl: './areas-of-expertise.css'
})
export class AreasOfExpertise {

  showForm = false;
  editingId: number | null = null;

  formData = this.emptyForm();

  expertiseAreas: ExpertiseArea[] = [
    {
      id: 1,
      title: 'Artificial Intelligence',
      category: 'Technology',
      description: 'Specialising in intelligent systems, machine learning applications and practical AI solutions.',
      skills: ['Machine Learning', 'Python', 'Neural Networks']
    },
    {
      id: 2,
      title: 'Data Science',
      category: 'Technology',
      description: 'Helping individuals understand data analysis, visualisation and data-driven decision making.',
      skills: ['Data Analysis', 'SQL', 'Power BI']
    },
    {
      id: 3,
      title: 'Cybersecurity',
      category: 'Technology',
      description: 'Providing guidance on digital security, risk management and protecting information systems.',
      skills: ['Network Security', 'Risk Assessment', 'Ethical Hacking']
    },
    {
      id: 4,
      title: 'Technology Innovation',
      category: 'Business',
      description: 'Exploring how technology can solve practical problems and create meaningful business value.',
      skills: ['Innovation Strategy', 'Research', 'Problem Solving']
    }
  ];

  private emptyForm() {
    return {
      title: '',
      category: '',
      description: '',
      skills: ''
    };
  }

  get totalSkills(): number {
    return this.expertiseAreas.reduce(
      (total, area) => total + area.skills.length,
      0
    );
  }

  openAddForm(): void {
    this.editingId = null;
    this.formData = this.emptyForm();
    this.showForm = true;
  }

  editExpertise(area: ExpertiseArea): void {
    this.editingId = area.id;

    this.formData = {
      title: area.title,
      category: area.category,
      description: area.description,
      skills: area.skills.join(', ')
    };

    this.showForm = true;
  }

  saveExpertise(): void {
    const skills = this.formData.skills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);

    const expertiseData = {
      title: this.formData.title.trim(),
      category: this.formData.category,
      description: this.formData.description.trim(),
      skills
    };

    if (!expertiseData.title || !expertiseData.category ||
        !expertiseData.description || skills.length === 0) {
      return;
    }

    if (this.editingId !== null) {
      this.expertiseAreas = this.expertiseAreas.map(area =>
        area.id === this.editingId
          ? { ...area, ...expertiseData }
          : area
      );
    } else {
      const newArea: ExpertiseArea = {
        id: Math.max(0, ...this.expertiseAreas.map(a => a.id)) + 1,
        ...expertiseData
      };

      this.expertiseAreas = [...this.expertiseAreas, newArea];
    }

    this.closeForm();
  }

  deleteExpertise(id: number): void {
    const confirmed = window.confirm(
      'Are you sure you want to remove this expertise area?'
    );

    if (!confirmed) {
      return;
    }

    this.expertiseAreas = this.expertiseAreas.filter(
      area => area.id !== id
    );
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.formData = this.emptyForm();
  }

}
