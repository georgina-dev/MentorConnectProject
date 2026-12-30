import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentLearning } from './student-learning';

describe('StudentLearning', () => {
  let component: StudentLearning;
  let fixture: ComponentFixture<StudentLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentLearning],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentLearning);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
