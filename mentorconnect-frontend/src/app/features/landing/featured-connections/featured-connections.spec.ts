import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturedConnections } from './featured-connections';

describe('FeaturedConnections', () => {
  let component: FeaturedConnections;
  let fixture: ComponentFixture<FeaturedConnections>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedConnections],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedConnections);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
