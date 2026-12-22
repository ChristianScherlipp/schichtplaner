import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { HoursBalancePipe } from '../../../../shared/pipes/hours-balance.pipe';

const HOURS = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
});

@Component({
    imports: [HoursBalancePipe],
    selector: 'app-employee-cell',
    styleUrl: './employee-cell.scss',
    templateUrl: './employee-cell.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeCell {
    readonly name = input.required<string>();
    readonly qualifications = input.required<string>();
    readonly hours = input.required<number>();
    readonly balance = input.required<number>();

    readonly hoursLabel = computed(() => `${HOURS.format(this.hours())} h`);
}
