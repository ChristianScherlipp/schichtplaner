import { HoursBalancePipe } from "./hours-balance.pipe";

describe('HoursBalancePipe', () => {
    const pipe =new HoursBalancePipe();

    it('adds a plus to overtime', () => {
        expect(pipe.transform(1.5)).toBe('+1,5');
    });

    it('keeps one decimal for missing hours', () => {
        expect(pipe.transform(-2)).toBe('-2,0');
    });

    it('shows zero without a sign', () => {
        expect(pipe.transform(0)).toBe('0,0');
    });
})