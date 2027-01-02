import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Shift } from '../../../../core/models/shift.model';
import { PIXELS_PER_HOUR } from '../../../../core/time-math/time.constants';
import { ShiftBlock } from '../shift-block/shift-block';
import { GapSpan } from '../../../../core/rules-engine/rest-gaps';
import { RestGap } from '../rest-gap/rest-gap';

@Component({
  imports: [ShiftBlock, RestGap],
  selector: 'app-matrix-row',
  styleUrl: './matrix-row.scss',
  templateUrl: './matrix-row.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MatrixRow {
  readonly shifts = input.required<Shift[]>();
  readonly gridStart = input.required<number>();
  readonly dayCount = input(7);
  readonly gaps = input<GapSpan[]>([]);
  readonly missing =  input(new Map<string, string>()); // shiftId to name

  protected readonly width = computed(() => this.dayCount() * 24 * PIXELS_PER_HOUR);
}
