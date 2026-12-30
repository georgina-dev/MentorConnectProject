import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MentorshipRequests } from './mentorship-requests';

describe('MentorshipRequests', () => {
  let component: MentorshipRequests;
  let fixture: ComponentFixture<MentorshipRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MentorshipRequests],
    }).compileComponents();

    fixture = TestBed.createComponent(MentorshipRequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
