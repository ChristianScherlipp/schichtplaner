import { cellKey } from './cell-key';

describe('cellKey', () => {
    it('combines employee and date', () => {
        const start = new Date(2026, 11, 7, 5, 45).getTime();
        expect(cellKey('e-2', start)).toBe('e-2|2026-12-07');
    });

    it('keeps a shift shortly after midnight on its local day', () => {
        const start = new Date(2026, 11, 8, 0, 30).getTime();
        expect(cellKey('e-2', start)).toBe('e-2|2026-12-08');
    });

    it('pads month and day with a zero', () => {
        const start = new Date(2027, 2, 5).getTime();
        expect(cellKey('e-2', start)).toBe('e-2|2027-03-05');
    });
})