import { timeToPosition } from './time-to-position';

function at(hour: number, minute: number): number {
    return new Date(2026, 11, 7, hour, minute).getTime();
}

describe('timeToPosition', () => {
    it('returns 0 at the grid start', () => {
        expect(timeToPosition(at(0, 0), at(0, 0))).toBe(0);
    });

    it('returns 390 for 06:30', () => {
        expect(timeToPosition(at(6, 30), at(0, 0))).toBe(390);
    });
});