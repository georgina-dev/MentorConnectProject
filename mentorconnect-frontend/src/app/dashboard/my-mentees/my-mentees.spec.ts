import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyMentees } from './my-mentees';

describe('MyMentees', () => {
  let component: MyMentees;
  let fixture: ComponentFixture<MyMentees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyMentees],
    }).compileComponents();

    fixture = TestBed.createComponent(MyMentees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
