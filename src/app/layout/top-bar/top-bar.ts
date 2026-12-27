import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Badge } from '../../shared/ui/badge/badge';
import { IconButton } from '../../shared/ui/icon-button/icon-button';

@Component({
  imports: [Badge, IconButton],
  selector: 'app-top-bar',
  styleUrl: './top-bar.scss',
  templateUrl: './top-bar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  readonly initials = input.required<string>();
  readonly unreadCount = input(0);
  readonly notificationClicked = output<void>();

  protected readonly bellLabel = computed(() =>
    this.unreadCount() > 0
      ? `Benachrichtigungen, ${this.unreadCount()} ungelesen`
      : 'Benachrichtigungen',
  );
}
