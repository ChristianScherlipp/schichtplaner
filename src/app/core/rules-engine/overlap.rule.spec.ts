import { Shift } from '../models/shift.model';
import { findOverlaps, shiftsOverlap } from './overlap.rule';

function shift(startHour: number, endHour: number, id = 's'): Shift {
    return {
        id,
        employeeId: 'e',
        stationId: 'st',
        start: new Date(2026, 11, 7, startHour).getTime(),
        end: new Date(2026, 11, 7, endHour).getTime(),
    };
}

describe('shiftsOverlap', () => {
    it('detects shifts that overlap', () => {
        expect(shiftsOverlap(shift(6, 14), shift(13, 21))).toBe(true);
    });

    it('detects shifts that do not overlap', () => {
        expect(shiftsOverlap(shift(6, 14), shift(15, 22))).toBe(false);
    });

    it('detects shifts that touch exactly', () => {
        expect(shiftsOverlap(shift(6, 14), shift(14, 22))).toBe(false);
    });
});

describe('findOverlaps', () => {
    it('reports one conflict for two overlapping shifts', () => {
        const conflicts = findOverlaps([shift(6, 14, 'a'), shift(13, 21, 'b')]);

        expect(conflicts.length).toBe(1);
        expect(conflicts[0].shiftIds).toEqual(['a', 'b']);
    });

    it('reports no conflict for separate shifts', () => {
        expect(findOverlaps([shift(6, 14, 'a'), shift(15, 22, 'b')]).length).toBe(0);
    });
});