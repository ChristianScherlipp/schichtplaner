import { shiftKind } from './shift-kind';

function at(hour: number, minute: number): number {
    return new Date(2026, 11, 7, hour, minute).getTime();
}

describe('shiftKind', () => {
    it('knows the three planned shifts', () => {
        expect(shiftKind(at(5, 45))).toBe('early');
        expect(shiftKind(at(13, 45))).toBe('late');
        expect(shiftKind(at(21, 45))).toBe('night');
    });

    it('counts the hours after midnight as night', () => {
        expect(shiftKind(at(2, 0))).toBe('night');
    });
});