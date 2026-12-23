export type ShiftKind = 'early' | 'late' | 'night';

export function shiftKind(start: number): ShiftKind {
    const hour = new Date(start).getHours();
    if (hour >= 4 && hour < 12) return 'early';
    if (hour >= 12 && hour < 20) return 'late';
    return 'night';
}