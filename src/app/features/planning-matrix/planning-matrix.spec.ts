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

  it('renders only the visible rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('app-matrix-row');
    expect(rows.length).toBe(17);
  });

  it('shows only the shifts of the visible days', () => {
    const firstRow: HTMLElement = fixture.nativeElement.querySelector('app-matrix-row');
    expect(firstRow.querySelectorAll('.shift-block').length).toBe(4);
  });


});
