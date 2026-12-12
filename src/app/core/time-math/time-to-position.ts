import { HOUR_MS, PIXELS_PER_HOUR } from './time.constants';

export function timeToPosition(time: number, gridStart: number): number {
    return ((time - gridStart) / HOUR_MS) * PIXELS_PER_HOUR;
}