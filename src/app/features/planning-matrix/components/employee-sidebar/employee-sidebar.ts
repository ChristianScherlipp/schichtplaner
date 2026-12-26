import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { EmployeeCell } from '../employee-cell/employee-cell';

export interface EmployeeRow {
  id: string;
  name: string;
  qualifications: string;
  hours: number;
  balance: number;
}

@Component({
  imports: [EmployeeCell],
  selector: 'app-employee-sidebar',
  styleUrl: './employee-sidebar.scss',
  templateUrl: './employee-sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeSidebar {
  readonly rows = input.required<EmployeeRow[]>();
  readonly total = input.required<number>();
  readonly shown = input.required<number>();
  readonly topSpace = input(0);
  readonly bottomSpace = input(0);

  protected readonly title = computed(() => `Mitarbeiter (${this.shown()} von ${this.total()})`);
}
