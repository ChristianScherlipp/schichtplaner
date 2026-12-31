import { Conflict } from "../models/conflict.model";
import { Shift } from "../models/shift.model";
import { toRestGaps } from './rest-gaps';

function shift(id: string, start: number, end: number): Shift {
    return { id, employeeId: 'e', stationId: 's', start, end };
}

const shifts = [shift('a', 100, 200), shift('b', 300, 400)];

function conflict(type: Conflict['type'], shiftIds: string[]): Conflict {
    return { type, shiftIds, employeeId: 'e', message: '' };
}

describe('toRestGaps', () => {
    it('turns a rest conflict into the time between both shifts', () => {
        const gaps = toRestGaps([conflict('rest-time', ['a', 'b'])], shifts);
        expect(gaps).toEqual([{ id: 'a-b', start: 200, end: 300 }]);
    });

    it('ignores other conflicts and unknown shifts', () => {
        const conflicts= [conflict('overlap', ['a', 'b']), conflict('rest-time', ['x', 'y'])];
        expect(toRestGaps(conflicts, shifts)).toEqual([]);
    });
});