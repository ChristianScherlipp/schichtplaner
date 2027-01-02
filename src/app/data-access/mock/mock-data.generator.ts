//  Erzeugt Testdaten
import { Employee } from '../../core/models/employee.model';
import { Qualification } from '../../core/models/qualification.model';
import { Shift } from '../../core/models/shift.model';
import { Station } from '../../core/models/station.model';

export const QUALIFICATIONS: Qualification[] = [
  { id: 'q-press-p2', name: 'Presse P2' },
  { id: 'q-cnc-f1', name: 'CNC F1' },
  { id: 'q-montage-m2', name: 'Montage M2' },
  { id: 'q-schweissen-s3', name: 'Schweißen S3' },
];

export const STATIONS: Station[] = [
  { id: 's-presse-p2', name: 'Presse P2', requiredQualificationId: 'q-press-p2', demand: 20 },
  { id: 's-cnc-f1', name: 'CNC F1', requiredQualificationId: 'q-cnc-f1', demand: 10 },
  { id: 's-montage-m2', name: 'Montage M2', requiredQualificationId: 'q-montage-m2', demand: 20 },
  {
    id: 's-schweissen-s3',
    name: 'Schweißen S3',
    requiredQualificationId: 'q-schweissen-s3',
    demand: 15,
  },
];

const FIRST_NAMES = ['Anna', 'Ben', 'Cem'];
const LAST_NAMES = ['Becker', 'Yilmaz', 'Nowak', 'Wolf'];

export function createEmployee(index: number): Employee {
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[index % LAST_NAMES.length];

  return {
    id: `e-${index}`,
    name: `${firstName} ${lastName}`,
    qualificationIds: [QUALIFICATIONS[index % QUALIFICATIONS.length].id],
    targetHours: 40,
  };
}

export function createEmployees(count: number): Employee[] {
  return Array.from({ length: count }, (_, index) => createEmployee(index));
}

//  hour 30 means 06:15 on the next day
const SHIFT_TIMES = [
  { start: [5, 45], end: [14, 15] },
  { start: [13, 45], end: [22, 15] },
  { start: [21, 45], end: [30, 15] },
];

function toTime(day: number, [hour, minute]: number[]): number {
  return new Date(2026, 11, 7 + day, hour, minute).getTime();
}

function createShift(index: number, day: number): Shift {
  const week = Math.floor(day / 7);
  // deliberate rest-time violation, so warnings are visible
  const isDemoConflict = index === 1 && day === 1;
  const slot = isDemoConflict ? 0 : (index + week) % SHIFT_TIMES.length;
  const times = SHIFT_TIMES[slot];
  const isDemoUnqualified = index === 0 && day === 2;

  return {
    id: `sh-${index}-${day}`,
    employeeId: `e-${index}`,
    stationId: STATIONS[isDemoUnqualified ? 1 : index % STATIONS.length].id,
    start: toTime(day, times.start),
    end: toTime(day, times.end),
  };
}

export function createShifts(employeeCount: number, dayCount: number): Shift[] {
  const days = Array.from({ length: dayCount }, (_, day) => day);
  const workdays = days.filter((day) => day % 7 < 5);

  return Array.from({ length: employeeCount }, (_, index) =>
    workdays.map((day) => createShift(index, day)),
  ).flat();
}
