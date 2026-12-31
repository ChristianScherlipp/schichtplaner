import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { shiftKind, ShiftKind } from '../../../../core/time-math/shift-kind';
import { ClockTimePipe } from '../../../../shared/pipes/clock-time.pipe';
import { timeToPosition } from '../../../../core/time-math/time-to-position';

const KIND_LABELS: Record<ShiftKind, string> = { early: 'Früh', late: 'Spät', night: 'Nacht' };

@Component({
  imports: [ClockTimePipe],
  selector: 'app-shift-block',
  styleUrl: './shift-block.scss',
  templateUrl: './shift-block.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShiftBlock {
  readonly start = input.required<number>();
  readonly end = input.required<number>();
  readonly gridStart = input.required<number>();
  readonly missing = input(''); // name of the missing qualification

  protected readonly kind = computed(() => shiftKind(this.start()));
  protected readonly kindLabel = computed(() => KIND_LABELS[this.kind()]);
  protected readonly left = computed(() => timeToPosition(this.start(), this.gridStart()));
  protected readonly width = computed(
    () => timeToPosition(this.end(), this.gridStart()) - this.left(),
  );
}
