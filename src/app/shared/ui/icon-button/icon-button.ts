import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ICON_FILES, IconName } from './icons';

@Component({
  imports: [],
  selector: 'app-icon-button',
  styleUrl: './icon-button.scss',
  templateUrl: './icon-button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconButton {
  readonly icon = input.required<IconName>();
  readonly ariaLabel = input.required<string>();
  readonly disabled = input(false);
  readonly clicked = output<void>();
  protected readonly mask = computed(() => `url(assets/icons/${ICON_FILES[this.icon()]})`);
}
