import { Employee } from '../models/employee.model';
import { Shift } from '../models/shift.model';
import { Station } from '../models/station.model';
import { findQualificationConflicts } from './qualification.rule';

const station: Station = {
    id: 'st',
    name: 'Presse P2',
    requiredQualificationId: 'q-press-p2',
    demand: 20,
};

const shift: Shift = { id: 's', employeeId: 'e', stationId: 'st', start: 0, end: 1, };

function employee(qualificationIds: string[]): Employee {
    return { id: 'e', name: 'A.Becker', qualificationIds, targetHours: 40, };
}

describe('findQualificationConflicts', () => {
    it('accepts an employee with the required qualification', () => {
        const employees = [employee(['q-press-p2', 'q-montage-m2'])];

        expect(findQualificationConflicts([shift], employees, [station]).length).toBe(0);
    });

    it('reports an employee without the required qualification', () => {
        const employees = [employee(['q-montage-m2'])];

        expect(findQualificationConflicts([shift], employees, [station]).length).toBe(1);
    });
});