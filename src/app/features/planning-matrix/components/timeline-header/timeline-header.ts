import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PIXELS_PER_HOUR } from '../../../../core/time-math/time.constants';

const WEEKDAY = new Intl.DateTimeFormat('de-DE', { weekday: 'short' });
const DAY_MONTH = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit' });

@Component({
  imports: [],
  selector: 'app-timeline-header',
  styleUrl: './timeline-header.scss',
  templateUrl: './timeline-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineHeader {
  readonly start = input.required<number>();
  readonly dayCount = input(7);

  protected readonly hours = [0, 4, 8, 12, 16, 20];
  protected readonly dayWidth = 24 * PIXELS_PER_HOUR;

  protected readonly days = computed(() => {
    const first = new Date(this.start());
    return Array.from({ length: this.dayCount() }, (_, index) => {
      const date = new Date(first.getFullYear(), first.getMonth(), first.getDate() + index);
      return { time: date.getTime(), label: `${WEEKDAY.format(date)} ${DAY_MONTH.format(date)}` };
    });
  });
}
