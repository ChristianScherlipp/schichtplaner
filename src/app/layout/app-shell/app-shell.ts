import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toast } from '../../shared/ui/toast/toast';
import { MainNav } from '../main-nav/main-nav';
import { TopBar } from '../top-bar/top-bar';

@Component({
  imports: [RouterOutlet, Toast, MainNav, TopBar],
  selector: 'app-app-shell',
  styleUrl: './app-shell.scss',
  templateUrl: './app-shell.html',
})
export class AppShell {
  // TODO: replace with real user data (login) and the notification service
  readonly initials = 'CS';
  readonly unreadCount = 0;
}
