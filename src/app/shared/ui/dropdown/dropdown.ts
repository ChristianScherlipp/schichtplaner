import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { ICON_FILES } from '../icon-button/icons';

export interface DropdownOption {
  id: string;
  label: string;
}

export interface DropdownItem {
  id: string | null;
  label: string;
}

@Component({
  imports: [],
  selector: 'app-dropdown',
  styleUrl: './dropdown.scss',
  templateUrl: './dropdown.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dropdown {
  readonly options = input.required<DropdownOption[]>();
  readonly ariaLabel = input.required<string>();
  readonly allLabel = input('Alle');
  readonly selected = model<string | null>(null);
  private static nextId = 0;
  protected readonly uid = `dropdown-${Dropdown.nextId++}`;

  protected readonly open = signal(false);
  protected readonly arrowMask = `url(assets/icons/${ICON_FILES.dropdown})`;
  protected readonly currentLabel = computed(
    () => this.options().find((option) => option.id === this.selected())?.label ?? this.allLabel(),
  );
  protected readonly items = computed<DropdownItem[]>(() => [
    { id: null, label: this.allLabel() },
    ...this.options(),
  ]);

  protected readonly activeIndex = signal(0);

  protected toggle(): void {
    if (this.open()) {
      this.close();
    } else {
      this.openList();
    }
  }

  protected choose(id: string | null): void {
    this.selected.set(id);
    this.open.set(false);
  }

  protected openList(): void {
    const selectedIndex = this.items().findIndex((item) => item.id === null);
    this.activeIndex.set(Math.max(selectedIndex, 0));
    this.open.set(true);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected onArrow(event: Event, step: number): void {
    event.preventDefault();
    if (!this.open()) {
      this.openList();
      return;
    }
    const last = 2;
    this.activeIndex.update((index) => Math.min(Math.max(index + step, 0), last));
  }

  protected onConfirm(event: Event): void {
    if (!this.open()) {
      return;
    }

    event.preventDefault();
    this.choose(this.items()[this.activeIndex()].id);
  }
}
