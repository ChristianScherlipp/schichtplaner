import { Pipe, PipeTransform } from "@angular/core";

const CLOCK = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });

@Pipe({ name: 'clockTime' })
export class ClockTimePipe implements PipeTransform {
    transform(time: number):string {
        return CLOCK.format(time);
    }
}