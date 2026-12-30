import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AreasOfExpertise } from './areas-of-expertise';

describe('AreasOfExpertise', () => {
  let component: AreasOfExpertise;
  let fixture: ComponentFixture<AreasOfExpertise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreasOfExpertise],
    }).compileComponents();

    fixture = TestBed.createComponent(AreasOfExpertise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
