import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Badge, BadgeVariant } from '../../../../shared/ui/badge/badge';

export interface ConflictEntry {
  id: string;
  employeeName: string;
  ruleLabel: string;
  time: string;
  shiftId: string;
}

@Component({
  imports: [Badge],
  selector: 'app-conflict-panel',
  styleUrl: './conflict-panel.scss',
  templateUrl: './conflict-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConflictPanel {
  readonly conflicts = input.required<ConflictEntry[]>();
  readonly shiftSelected = output<string>();

  protected readonly count = computed(() => this.conflicts().length);
  protected readonly badgeVariant = computed<BadgeVariant>(() =>
    this.count() > 0 ? 'conflict' : 'success',
  );

  protected select(entry: ConflictEntry): void {
    this.shiftSelected.emit(entry.shiftId);
  }
}
