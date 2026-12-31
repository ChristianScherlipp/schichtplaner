import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatrixRow } from './matrix-row';

const at = (day: number, hour: number, minute: number): number =>
  new Date(2026, 11, day, hour, minute).getTime();

const shift = (id: string, day: number) => ({
  id,
  employeeId: 'e1',
  stationId: 's1',
  start: at(day, 5, 45),
  end: at(day, 14, 15),
});

describe('MatrixRow', () => {
  let fixture: ComponentFixture<MatrixRow>;

  const bars = (): NodeListOf<HTMLElement> =>
    fixture.nativeElement.querySelectorAll('.shift-block');

  beforeEach(async () => {
    fixture = TestBed.createComponent(MatrixRow);
    fixture.componentRef.setInput('shifts', [shift('1', 7), shift('2', 8)]);
    fixture.componentRef.setInput('gridStart', at(7, 0, 0));
    await fixture.whenStable();
  });

  it('renders one bar per shift', () => {
    expect(bars().length).toBe(2);
  });

  it('places the bars on their days', () => {
    expect(bars()[0].style.left).toBe('115px');
    expect(bars()[1].style.left).toBe('595px');
  });

  it('is as wide as all days', () => {
    const row: HTMLElement = fixture.nativeElement.querySelector('.matrix-row');
    expect(row.style.width).toBe('3360px');
  });

  it('draws a rest gap at its position', async () => {
    const gap = { id: '1-2', start: at(7, 14, 15), end: at(8, 5, 45) };
    fixture.componentRef.setInput('gaps', [gap]);
    await fixture.whenStable();

    const gaps = fixture.nativeElement.querySelectorAll('.rest-gap');
    expect(gaps.length).toBe(1);
    expect(gaps[0].style.left).toBe('285px');
  });
});
