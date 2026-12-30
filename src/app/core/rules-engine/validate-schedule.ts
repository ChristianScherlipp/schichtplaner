import { Conflict } from "../models/conflict.model";
import { Employee } from "../models/employee.model";
import { Shift } from "../models/shift.model";
import { Station } from "../models/station.model";
import { findOverlaps } from "./overlap.rule";
import { findQualificationConflicts } from "./qualification.rule";
import { findRestTimeConflicts } from "./rest-time.rule";

function groupByEmployee(shifts: Shift[]): Map<string, Shift[]> {
    const groups = new Map<string, Shift[]>();
    for (const shift of shifts) {
        const list = groups.get(shift.employeeId) ?? [];
        list.push(shift);
        groups.set(shift.employeeId, list);
    }
    return groups;
}

export function validateSchedule(shifts: Shift[], employees: Employee[], stations: Station[]): Conflict[] {
    const perEmployee = [...groupByEmployee(shifts).values()].flatMap((own) => [
        ...findOverlaps(own),
        ...findRestTimeConflicts(own),
    ]);
    return [...perEmployee, ...findQualificationConflicts(shifts, employees, stations)];
}
