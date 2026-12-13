import { Employee } from '../models/employee.model';
import { Shift } from '../models/shift.model';
import { workingHours } from '../time-math/duration';

export function hoursBalance(shifts: Shift[], employee: Employee): number {
    const planned = shifts.reduce((sum, shift) => sum + workingHours(shift), 0)

    return planned - employee.targetHours;
}