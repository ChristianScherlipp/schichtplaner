import { Conflict } from "../models/conflict.model";
import { Shift } from "../models/shift.model";

export interface GapSpan {
    id: string;
    start: number;
    end: number;
}

export function toRestGaps(conflicts: Conflict[], shifts: Shift[]): GapSpan[] {
    const byId = new Map(shifts.map((shift) => [shift.id, shift]));

    return conflicts
        .filter((c) => c.type === 'rest-time' && byId.has(c.shiftIds[0]))
        .map(({ shiftIds: [earlier, later] }) => ({
            id: `${earlier}-${later}`,
            start: byId.get(earlier)!.end,
            end: byId.get(later)!.start,
        }));
}