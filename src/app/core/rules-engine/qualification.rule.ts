import { Conflict } from '../models/conflict.model';
import { Employee } from '../models/employee.model';
import { Shift } from '../models/shift.model';
import { Station } from '../models/station.model';

function createQualificationConflict(shift: Shift): Conflict {
    return {
        type: 'qualification',
        employeeId: shift.employeeId,
        shiftIds: [shift.id],
        message: 'Qualifikation fehlt',
    };
}

export function findQualificationConflicts(
    shifts: Shift[],
    employees: Employee[],
    stations: Station[],
): Conflict[] {
    const conflicts: Conflict[] = [];

    for (const shift of shifts) {
        const employee = employees.find((e) => e.id === shift.employeeId);
        const station = stations.find((s) => s.id === shift.stationId);

        if (employee && station && !employee.qualificationIds.includes(station.requiredQualificationId)) {
            conflicts.push(createQualificationConflict(shift));
        }
    }

    return conflicts;
}