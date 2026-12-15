import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconButton } from '../icon-button/icon-button';
import { ToastService } from './toast.service';

@Component({
  imports: [IconButton],
  selector: 'app-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toast {
  private readonly service = inject(ToastService);
  protected readonly toasts = this.service.toasts;

  protected dismiss(id: number): void {
    this.service.dismiss(id);
  }
}
