import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpertiseRequests } from './expertise-requests';

describe('ExpertiseRequests', () => {
  let component: ExpertiseRequests;
  let fixture: ComponentFixture<ExpertiseRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpertiseRequests],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpertiseRequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
