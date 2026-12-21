import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ICON_FILES, IconName } from '../icon-button/icons';

@Component({
  imports: [ RouterLink, RouterLinkActive ],
  selector: 'app-nav-item',
  styleUrl: './nav-item.scss',
  templateUrl: './nav-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavItem {
  readonly label = input.required<string>();
  readonly route = input.required<string>();
  readonly icon = input<IconName>();
  readonly expanded = input<boolean>();
  readonly child = input(false);

  protected readonly mask = computed(() => {
    const name = this.icon();
    return name ? `url(assets/icons/${ICON_FILES[name]})` : null;
  });

  protected readonly activeClass = computed(() => 
    this.child() ? 'nav-item--child-active' : 'nav-item--active',
  );
}
