import { snapToGrid } from './snap-to-grid';

function at(hour: number, minute: number): number {
    return new Date(2026, 11, 7, hour, minute).getTime();
}

describe('snapToGrid', () => {
    it('rounds 10:07 down to 10:00', () => {
        expect(snapToGrid(at(10, 7))).toBe(at(10, 0));
    });

    it('rounds 10:08 up to 10:15', () => {
        expect(snapToGrid(at(10, 8))).toBe(at(10, 15));
    });
});

