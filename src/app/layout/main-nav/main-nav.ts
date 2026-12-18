import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NavItem } from '../../shared/ui/nav-item/nav-item';
import { NAVIGATION, NavigationItem } from '../navigation.config';

@Component({
  imports: [NavItem],
  selector: 'app-main-nav',
  styleUrl: './main-nav.scss',
  templateUrl: './main-nav.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainNav {
  protected readonly items = NAVIGATION;
  protected readonly openGroup = signal<string | null>(null);

  protected isOpen(item: NavigationItem): boolean {
    return this.openGroup() === item.route;
  }

  protected select(item: NavigationItem): void {
    this.openGroup.set( item.children ? item.route : null);
  }
}
