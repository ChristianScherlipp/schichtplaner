import { Shift } from '../models/shift.model';
import { countPresent, isUnderstaffed } from './capacity';

function at(hour: number, minute = 0): number {
    return new Date(2026, 11, 7, hour, minute).getTime();
}

const early: Shift = {
    id: 'early',
    employeeId: 'a',
    stationId: 'st',
    start: at(5, 45),
    end: at(14, 15),
};

const late: Shift = {
    id: 'late',
    employeeId: 'b',
    stationId: 'st',
    start: at(13, 45),
    end: at(22, 15),
};

describe('countPresent', () => {
    it('counts only the early shift from 06:00 to 08:00', () => {
        expect(countPresent([early, late], at(6), at(8))).toBe(1);
    });

    it('counts only the early shift from 12:00 to 14:00', () => {
        expect(countPresent([early, late], at(12), at(14))).toBe(1);
    });

    it('counts only the late shift from 14:00 to 16:00', () => {
        expect(countPresent([late, early], at(14), at(16))).toBe(1);
    });
});

describe('isUnderstaffed', () => {
    it('is understaffed with 3 of 4', () => {
        expect(isUnderstaffed(3, 4)).toBe(true);
    });

    it('is not understaffed with 4 of 4', () => {
        expect(isUnderstaffed(4, 4)).toBe(false);
    });
});