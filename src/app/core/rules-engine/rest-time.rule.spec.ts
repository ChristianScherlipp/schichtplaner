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
});