import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toast } from '../../shared/ui/toast/toast';

@Component({
  imports: [RouterOutlet, Toast],
  selector: 'app-app-shell',
  styleUrl: './app-shell.scss',
  templateUrl: './app-shell.html',
})
export class AppShell {}
