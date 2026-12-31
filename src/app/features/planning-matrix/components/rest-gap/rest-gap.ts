import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { timeToPosition } from '../../../../core/time-math/time-to-position';
import { HOUR_MS } from '../../../../core/time-math/time.constants';

@Component({
  imports: [],
  selector: 'app-rest-gap',
  styleUrl: './rest-gap.scss',
  templateUrl: './rest-gap.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RestGap {
  readonly start = input.required<number>(); // end of the earlier shift
  readonly end = input.required<number>(); // start of the later shift
  readonly gridStart = input.required<number>();

  protected readonly left = computed(() => timeToPosition(this.start(), this.gridStart()));
  protected readonly width = computed(() => timeToPosition(this.end(), this.start()));
  protected readonly label = computed(() => {
    const hours = (this.end() - this.start()) / HOUR_MS;
    return `${hours.toLocaleString('de-DE')} h`;
  });
}
