import { Shift } from '../models/shift.model';
import { workingHours } from './duration';

function shift(startHour: number, endHour: number): Shift {
    return {
        id: 's',
        employeeId: 'e',
        stationId: 'st',
        start: new Date(2026, 11, 7, startHour).getTime(),
        end: new Date(2026, 11, 7, endHour).getTime(),
    };
}

describe('workingHours', () => {
    it('subtracts the break from an 8 hour shift', () => {
        expect(workingHours(shift(6, 14))).toBe(7.5);
    });

    it('subtracts nothing from a 5 hour shift', () => {
        expect(workingHours(shift(6, 11))).toBe(5);
    });
});