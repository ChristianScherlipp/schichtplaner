import { createEmployees, createShifts } from './mock-data.generator'

describe('mock data', () => {
    it('creates 200 employees over 4 weeks', () => {
        expect(createEmployees(200).length).toBe(200);
        expect(createShifts(200, 28).length).toBe(4000);
    });
});