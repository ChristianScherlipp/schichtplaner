import { Conflict } from "../models/conflict.model";
import { Qualification } from "../models/qualification.model";
import { Shift } from "../models/shift.model";
import { Station } from "../models/station.model";

export function toMissingQualifications(
    conflicts: Conflict[],
    shifts: Shift[],
    stations: Station[],
    qualifications: Qualification[],
): Map<string, string> {
    const flagged = conflicts.filter((c) => c.type === 'qualification').map((c) => c.shiftIds[0]);
    const names = new Map<string, string>();

    for (const shift of shifts.filter((sh) => flagged.includes(sh.id))) {
        const station = stations.find((st) => st.id === shift.stationId);
        const qualification = qualifications.find((q) => q.id === station?.requiredQualificationId);
        names.set(shift.id, qualification?.name ?? '');
    }
    return names;
}