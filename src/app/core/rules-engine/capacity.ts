import { Shift } from '../models/shift.model';

export function countPresent(shifts: Shift[], windowStart: number, windowEnd: number): number {
    const middle = (windowStart + windowEnd) / 2;

    return shifts.filter((shift) => shift.start <= middle && middle < shift.end).length
}

export function isUnderstaffed(present: number, demand: number): boolean {
  return present < demand;
}