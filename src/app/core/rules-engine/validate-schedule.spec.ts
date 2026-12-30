import { Shift } from '../models/shift.model';
import { validateSchedule } from './validate-schedule';

function shift(id: string, employeeId: string): Shift {
    const start = new Date(2026, 11, 7, 6).getTime();
    const end = new Date(2026, 11, 7, 14).getTime();
    return { id, employeeId, stationId: 's', start, end };
}

describe('validateSchedule', () => {
    it('reports two parallel shifts of one employee', () => {
        const conflicts = validateSchedule([shift('a', 'e-1'), shift('b', 'e-1')], [], []);
        expect(conflicts.map((c) => c.type)).toEqual(['overlap', 'rest-time']);
    });

    it('ignores parallel shifts of different employees', () => {
        const conflicts = validateSchedule([shift('a', 'e-1'), shift('b', 'e-2')], [], []);
        expect(conflicts).toEqual([]);
    });
});