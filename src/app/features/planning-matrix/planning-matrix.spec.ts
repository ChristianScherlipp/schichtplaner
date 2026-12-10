import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanningMatrix } from './planning-matrix';

describe('PlanningMatrix', () => {
  let component: PlanningMatrix;
  let fixture: ComponentFixture<PlanningMatrix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningMatrix],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanningMatrix);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
