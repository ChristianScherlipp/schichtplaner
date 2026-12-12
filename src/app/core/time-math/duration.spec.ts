import { Shift } from '../models/shift.model';
import { shiftDurationHours, workingHours } from './duration';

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

    it('counts 7 hours for the night shift at the daylight saving change', () => {
        const night: Shift = {
            id: 's',
            employeeId: 'e',
            stationId: 'st',
            start: new Date(2027, 2, 27, 22, 0).getTime(),
            end: new Date(2027, 2, 28, 6, 0).getTime(),
        };
        expect(shiftDurationHours(night)).toBe(7);
    });
});