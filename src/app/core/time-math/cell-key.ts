import { Shift } from '../models/shift.model';

export function cellKey(employeeId: string, start: number): string {
  const date = new Date(start);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${employeeId}|${year}-${month}-${day}`;
}

export function groupByCell(shifts: Shift[]): Map<string, Shift[]> {
  const cells = new Map<string, Shift[]>();
  for (const shift of shifts) {
    const key = cellKey(shift.employeeId, shift.start);
    const list = cells.get(key) ?? [];
    list.push(shift);
    cells.set(key, list);
  }
  return cells;
}
