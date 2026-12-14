import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';

export interface ButtonGroupOption {
    id: string;
    label: string;
}

@Component({
    imports: [],
    selector: 'app-button-group',
    styleUrl: './button-group.scss',
    templateUrl: './button-group.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGroup {
    readonly options = input.required<ButtonGroupOption[]>();
    readonly ariaLabel = input.required<string>();
    readonly selected = model.required<string>();

    protected select(id: string): void {
        this.selected.set(id);
    }

    protected readonly zoom = signal('week');
protected readonly zoomOptions = [
  { id: 'day', label: 'Tag' },
  { id: 'week', label: 'Woche' },
  { id: 'month', label: 'Monat' },
];
}
