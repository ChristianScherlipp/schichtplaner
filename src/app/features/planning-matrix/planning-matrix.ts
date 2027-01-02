import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { EmployeeRow, EmployeeSidebar } from './components/employee-sidebar/employee-sidebar';
import { Shift } from '../../core/models/shift.model';
import { Qualification } from '../../core/models/qualification.model';
import { ScheduleStore } from '../../data-access/store/schedule.store';
import { TimelineHeader } from './components/timeline-header/timeline-header';
import { MatrixRow } from './components/matrix-row/matrix-row';
import { workingHours } from '../../core/time-math/duration';
import { hoursBalance } from '../../core/rules-engine/hours-balance';
import { Employee } from '../../core/models/employee.model';
import { ViewportRangeService } from './services/viewport-range.service';
import { PIXELS_PER_HOUR } from '../../core/time-math/time.constants';
import { GapSpan, toRestGaps } from '../../core/rules-engine/rest-gaps';
import { Conflict } from '../../core/models/conflict.model';
import { toMissingQualifications } from '../../core/rules-engine/missing-qualifications';

interface MatrixEntry extends EmployeeRow {
  shifts: Shift[];
  gaps: GapSpan[];
}

const DAY_COUNT = 7;
const ROW_HEIGHT = 60; // must match 3.75rem in matrix-row and employee-cell
const BUFFER = 3;
const DAY_WIDTH = 24 * PIXELS_PER_HOUR;
const DAY_BUFFER = 1;

function qualificationNames(ids: string[], qualifications: Qualification[]): string {
  return qualifications
    .filter((q) => ids.includes(q.id))
    .map((q) => q.name)
    .join(', ');
}

function toEntry(
  employee: Employee,
  allShifts: Shift[],
  qualifications: Qualification[],
  conflicts: Conflict[],
): MatrixEntry {
  const shifts = allShifts.filter((shift) => shift.employeeId === employee.id);

  return {
    id: employee.id,
    name: employee.name,
    qualifications: qualificationNames(employee.qualificationIds, qualifications),
    hours: shifts.reduce((sum, shift) => sum + workingHours(shift), 0),
    balance: hoursBalance(shifts, employee),
    shifts,
    gaps: toRestGaps(conflicts, shifts),
  };
}

function dayStart(gridStart: number, offset: number): number {
  const date = new Date(gridStart);
  date.setDate(date.getDate() + offset);
  return date.getTime();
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
  protected readonly store = inject(ScheduleStore);
  protected readonly entries = computed(() =>
    this.store
      .employeeEntities()
      .map((employee) =>
        toEntry(
          employee,
          this.store.shiftEntities(),
          this.store.qualificationEntities(),
          this.store.conflicts(),
        ),
      ),
  );

  protected readonly missing = computed(() =>
    toMissingQualifications(
      this.store.conflicts(),
      this.store.shiftEntities(),
      this.store.stationEntities(),
      this.store.qualificationEntities(),
    ),
  );

  private readonly rangeService = inject(ViewportRangeService);
  protected readonly scrollTop = signal(0);
  protected readonly viewportHeight = signal(800);
  protected readonly scrollLeft = signal(0);
  protected readonly viewportWidth = signal(1200);

  protected readonly range = computed(() =>
    this.rangeService.visibleRange(
      this.scrollTop(),
      this.viewportHeight(),
      ROW_HEIGHT,
      this.entries().length,
      BUFFER,
    ),
  );

  protected readonly dayRange = computed(() =>
    this.rangeService.visibleRange(
      this.scrollLeft(),
      this.viewportWidth(),
      DAY_WIDTH,
      DAY_COUNT,
      DAY_BUFFER,
    ),
  );

  protected readonly windowStart = computed(() => dayStart(this.gridStart, this.dayRange().start));
  protected readonly windowEnd = computed(() => dayStart(this.gridStart, this.dayRange().end));
  protected readonly visibleDayCount = computed(() => this.dayRange().end - this.dayRange().start);
  protected readonly headerSpace = computed(() => this.dayRange().start * DAY_WIDTH);
  protected readonly visibleEntries = computed(() =>
    this.entries()
      .slice(this.range().start, this.range().end)
      .map((entry) => ({
        ...entry,
        shifts: entry.shifts.filter(
          (shift) => shift.end > this.windowStart() && shift.start < this.windowEnd(),
        ),
      })),
  );
  protected readonly topSpace = computed(() => this.range().start * ROW_HEIGHT);
  protected readonly bottomSpace = computed(
    () => (this.entries().length - this.range().end) * ROW_HEIGHT,
  );

  protected onScroll(event: Event): void {
    const element = event.target as HTMLElement;
    this.scrollTop.set(element.scrollTop);
    this.viewportHeight.set(element.clientHeight);
    this.scrollLeft.set(element.scrollLeft);
    this.viewportWidth.set(element.clientWidth);
  }
}
