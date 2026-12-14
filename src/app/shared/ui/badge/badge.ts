import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BadgeVariant = 'neutral' | 'conflict' | 'success';

@Component({
    imports: [],
    selector: 'app-badge',
    styleUrl: './badge.scss',
    templateUrl: './badge.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Badge {
    readonly label = input.required<string | number>();
    readonly variant = input<BadgeVariant>('neutral');
}
