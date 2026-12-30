import { Shift } from '../models/shift.model';
import { findRestTimeConflicts } from './rest-time.rule';

function shift(day: number, startHour: number, endHour: number, id: string): Shift {
  return {
    id,
    employeeId: 'e',
    stationId: 'st',
    start: new Date(2026, 11, day, startHour).getTime(),
    end: new Date(2026, 11, day, endHour).getTime(),
  };
}

describe('findRestTimeConflicts', () => {
  it('reports a conflict for 8 hours of rest', () => {
    const conflicts = findRestTimeConflicts([shift(7, 14, 22, 'a'), shift(8, 6, 14, 'b')]);

    expect(conflicts.length).toBe(1);
  });

  it('accepts 11 hours of reset', () => {
    const conflicts = findRestTimeConflicts([shift(7, 14, 22, 'a'), shift(8, 9, 17, 'b')]);

    expect(conflicts.length).toBe(0);
  });

  it('finds the conflict when the shifts come in reverse order', () => {
    const conflicts = findRestTimeConflicts([shift(8, 6, 14, 'b'), shift(7, 14, 22, 'a')]);

    expect(conflicts.length).toBe(1);
    expect(conflicts[0].shiftIds).toEqual(['a', 'b']);
  });

  it('reports back-to-back shifts without any rest', () => {
    const conflicts = findRestTimeConflicts([shift(7, 6, 14, 'a'), shift(7, 14, 22, 'b')]);
    expect(conflicts.length).toBe(1);
  });
});
