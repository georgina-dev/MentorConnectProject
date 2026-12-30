import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscoverFilters } from './discover-filters';

describe('DiscoverFilters', () => {
  let component: DiscoverFilters;
  let fixture: ComponentFixture<DiscoverFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscoverFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(DiscoverFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
