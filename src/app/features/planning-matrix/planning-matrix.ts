import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmployeeRow, EmployeeSidebar } from './components/employee-sidebar/employee-sidebar';
import { Shift } from '../../core/models/shift.model';
import { createEmployees, createShifts, QUALIFICATIONS } from '../../data-access/mock/mock-data.generator';
import { TimelineHeader } from './components/timeline-header/timeline-header';
import { MatrixRow } from './components/matrix-row/matrix-row';
import { workingHours } from '../../core/time-math/duration';
import { hoursBalance } from '../../core/rules-engine/hours-balance';
import { Employee } from '../../core/models/employee.model';

interface MatrixEntry extends EmployeeRow {
  shifts: Shift[];
}

const DAY_COUNT = 7;
const ALL_SHIFTS = createShifts(10, DAY_COUNT);

function qualificationNames(ids: string[]): string {
  return QUALIFICATIONS.filter((q) => ids.includes(q.id)).map((q) => q.name).join(', ');
}

function toEntry(employee: Employee): MatrixEntry {
  const shifts = ALL_SHIFTS.filter((shift) => shift.employeeId === employee.id);

  return {
    id: employee.id,
    name: employee.name,
    qualifications: qualificationNames(employee.qualificationIds),
    hours: shifts.reduce((sum, shift) => sum + workingHours(shift), 0),
    balance: hoursBalance(shifts, employee),
    shifts,
  };
}

@Component({
  imports: [EmployeeSidebar, TimelineHeader, MatrixRow],
  selector: 'app-planning-matrix',
  styleUrl: './planning-matrix.scss',
  templateUrl: './planning-matrix.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanningMatrix {
  protected readonly gridStart = new Date(2026, 11, 7).getTime();
  protected readonly entries = createEmployees(10).map(toEntry);
}
