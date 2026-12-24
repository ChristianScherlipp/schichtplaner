import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanningMatrix } from './planning-matrix';

describe('PlanningMatrix', () => {
  let fixture: ComponentFixture<PlanningMatrix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningMatrix],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanningMatrix);
    await fixture.whenStable();
  });

  it('renders one row per employee', () => {
    const rows = fixture.nativeElement.querySelectorAll('app-matrix-row');
    expect(rows.length).toBe(10);
  });

  it('gives every row its shifts', () => {
    const firstRow: HTMLElement = fixture.nativeElement.querySelector('app-matrix-row');
    expect(firstRow.querySelectorAll('.shift-block').length).toBe(5);
  });


});
