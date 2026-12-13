import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-button',
    styleUrl: './button.scss',
    templateUrl: './button.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
    readonly label = input.required<string>();
    readonly variant = input<'primary' | 'secondary'>('secondary');
    readonly disabled = input(false);
    readonly clicked = output<void>();
}
