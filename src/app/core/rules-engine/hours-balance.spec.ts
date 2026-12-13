import { Employee } from '../models/employee.model';
import { Shift } from '../models/shift.model';
import { hoursBalance } from './hours-balance';

function shift(day: number): Shift {
    return {
        id: `s-${day}`,
        employeeId: 'e',
        stationId: 'st',
        start: new Date(2026, 11, day, 6).getTime(),
        end: new Date(2026, 11, day, 14).getTime(),
    };
}

function employee(targetHours: number): Employee {
    return { id: 'e', name: 'A. Becker', qualificationIds: [], targetHours, };
}

const week = [shift(7), shift(8), shift(9), shift(10), shift(11)];

describe('hoursBalance', () => {
    it('is negative when less is planned than required', () => {
        expect(hoursBalance(week, employee(40))).toBe(-2.5)
    });

    it('is positive when more is planned than required', () => {
        expect(hoursBalance(week, employee(37))).toBe(0.5)
    });
});