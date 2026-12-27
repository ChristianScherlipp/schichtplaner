import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NavItem } from '../../shared/ui/nav-item/nav-item';
import { NAVIGATION, NavigationItem } from '../navigation.config';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

@Component({
  imports: [NavItem],
  selector: 'app-main-nav',
  styleUrl: './main-nav.scss',
  templateUrl: './main-nav.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainNav {
  protected readonly items = NAVIGATION;

  private readonly router = inject(Router);

  protected isOpen(item: NavigationItem): boolean {
    const current = this.url();
    return current === item.route || current.startsWith(`${item.route}/`);
  }

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );
}
