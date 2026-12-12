import { Shift } from '../models/shift.model';
import { BREAK_MINUTES, BREAK_THRESHOLD_HOURS, HOUR_MS, MINUTE_MS } from './time.constants';


export function shiftDurationHours(shift: Shift): number {
    return (shift.end - shift.start) / HOUR_MS;
}

export function workingHours(shift: Shift): number {
    const duration = shiftDurationHours(shift);
    if (duration <= BREAK_THRESHOLD_HOURS) {
        return duration;
    }
    return duration - (BREAK_MINUTES * MINUTE_MS) / HOUR_MS;
}