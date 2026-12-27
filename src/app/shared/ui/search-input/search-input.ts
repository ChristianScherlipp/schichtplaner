import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-search-input',
  styleUrl: './search-input.scss',
  templateUrl: './search-input.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchInput {
  readonly ariaLabel = input.required<string>();
  readonly placeholder = input('');
  readonly searched = output<string>();
  protected readonly text = signal('');

  protected search(): void {
    this.searched.emit(this.text().trim());
  }

  protected clear(): void {
    this.text.set('');
    this.searched.emit('');
  }
}
