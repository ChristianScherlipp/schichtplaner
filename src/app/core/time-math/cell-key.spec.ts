import { Shift } from '../models/shift.model';
import { cellKey, groupByCell } from './cell-key';

describe('cellKey', () => {
  it('combines employee and date', () => {
    const start = new Date(2026, 11, 7, 5, 45).getTime();
    expect(cellKey('e-2', start)).toBe('e-2|2026-12-07');
  });

  it('keeps a shift shortly after midnight on its local day', () => {
    const start = new Date(2026, 11, 8, 0, 30).getTime();
    expect(cellKey('e-2', start)).toBe('e-2|2026-12-08');
  });

  it('pads month and day with a zero', () => {
    const start = new Date(2027, 2, 5).getTime();
    expect(cellKey('e-2', start)).toBe('e-2|2027-03-05');
  });
});

function shift(id: string, day: number, hour: number): Shift {
  const start = new Date(2026, 11, day, hour).getTime();
  return { id, employeeId: 'e-2', stationId: 's', start, end: start };
}

describe('groupByCell', () => {
  it('collects two shifts of the same day in one cell', () => {
    const cells = groupByCell([shift('a', 7, 6), shift('b', 7, 14)]);
    expect(cells.size).toBe(1);
    expect(cells.get('e-2|2026-12-07')?.length).toBe(2);
  });

  it('separates shifts of different days', () => {
    const cells = groupByCell([shift('a', 7, 6), shift('b', 8, 6)]);
    expect(cells.size).toBe(2);
  });
});
