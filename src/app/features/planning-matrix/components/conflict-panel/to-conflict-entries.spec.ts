import { toConflictEntries } from './to-conflict-entries';

const start = new Date(2026, 11, 9, 5, 45).getTime();
const shifts = [{ id: 'a', employeeId: 'e', stationId: 'st', start, end: start + 1 }];
const employees = [{ id: 'e', name: 'Anna Becker', qualificationIds: [], targetHours: 40 }];

describe('toConflictEntries', () => {
    it('turns a conflict into readable text', () => {
        const conflict = { type: 'qualification' as const, shiftIds: ['a'], employeeId: 'e', message: '' };
        const [entry] = toConflictEntries([conflict], shifts, employees);

        expect(entry.employeeName).toBe('Anna Becker');
        expect(entry.ruleLabel).toBe('Qualifikation fehlt');
        expect(entry.time).toContain('Mi., 09.12.'); // day and month
        expect(entry.shiftId).toBe('a');
    });
});