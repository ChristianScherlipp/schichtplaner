import { Shift } from '../models/shift.model';
import { Conflict } from '../models/conflict.model';

export function shiftsOverlap(a: Shift, b: Shift): boolean {
    return a.start < b.end && b.start < a.end;
}

export function findOverlaps(shifts: Shift[]): Conflict[] {
    const conflicts: Conflict[] = [];

    for (let i = 0; i < shifts.length; i++) {
        for (let j = i + 1; j < shifts.length; j++) {
            if (shiftsOverlap(shifts[i], shifts[j])) {
                conflicts.push({
                    type: 'overlap',
                    employeeId: shifts[i].employeeId,
                    shiftIds: [shifts[i].id, shifts[j].id],
                    message: 'Schichten überschneiden sich',
                });
            }
        }
    }

    return conflicts;
}