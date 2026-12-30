import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OurCommunity } from './our-community';

describe('OurCommunity', () => {
  let component: OurCommunity;
  let fixture: ComponentFixture<OurCommunity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurCommunity],
    }).compileComponents();

    fixture = TestBed.createComponent(OurCommunity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
