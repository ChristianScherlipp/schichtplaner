import { Pipe, PipeTransform } from "@angular/core";

const BALANCE = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero'
});

@Pipe({ name: 'hoursBalance' })
export class HoursBalancePipe implements PipeTransform {
    transform(value: number): string {
        return BALANCE.format(value);
    }
}