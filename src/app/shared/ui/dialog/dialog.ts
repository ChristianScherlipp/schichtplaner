import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-dialog',
  styleUrl: './dialog.scss',
  templateUrl: './dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialog {
  private static nextId = 0;

  readonly heading = input.required<string>();
  readonly open = model(false);

  protected readonly titleId = `dialog-title-${Dialog.nextId++}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => this.sync(this.dialog().nativeElement, this.open()));
  }

  protected close(): void {
    this.open.set(false);
  }

  private sync(element: HTMLDialogElement, shouldOpen: boolean): void {
    if (shouldOpen && !element.open) {
      element.showModal();
    } else {
      element.close();
    }
  }
}
