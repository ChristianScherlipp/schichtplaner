import { Conflict } from '../models/conflict.model';
import { Shift } from '../models/shift.model';
import { HOUR_MS, MIN_REST_HOURS } from '../time-math/time.constants';

function createRestConflict(previous: Shift, current: Shift): Conflict {
    return {
        type: 'rest-time',
        employeeId: current.employeeId,
        shiftIds: [previous.id, current.id],
        message: 'Ruhezeit unterschritten',
    };
}

export function findRestTimeConflicts(shifts: Shift[]): Conflict[] {
    const sorted = [...shifts].sort((a, b) => a.start - b.start);
    const conflicts: Conflict[] = [];

    for (let i = 1; i < sorted.length; i++) {
        const restMs = sorted[i].start - sorted[i - 1].end;

        if (restMs < MIN_REST_HOURS * HOUR_MS) {
            conflicts.push(createRestConflict(sorted[i - 1], sorted[i]));
        }
    }
    return conflicts;
}