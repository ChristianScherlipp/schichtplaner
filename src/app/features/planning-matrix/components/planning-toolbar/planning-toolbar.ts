import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { Badge, BadgeVariant } from '../../../../shared/ui/badge/badge';
import { Button } from '../../../../shared/ui/button/button';
import { ButtonGroup, ButtonGroupOption } from '../../../../shared/ui/button-group/button-group';
import { Dropdown, DropdownOption } from '../../../../shared/ui/dropdown/dropdown';
import { IconButton } from '../../../../shared/ui/icon-button/icon-button';
import { SearchInput } from '../../../../shared/ui/search-input/search-input';

@Component({
  imports: [Badge, Button, ButtonGroup, Dropdown, IconButton, SearchInput],
  selector: 'app-planning-toolbar',
  styleUrl: './planning-toolbar.scss',
  templateUrl: './planning-toolbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanningToolbar {
  readonly rangeLabel = input.required<string>();
  readonly stations = input.required<DropdownOption[]>();
  readonly conflictCount = input(0);
  readonly view = model('week');
  readonly station = model<string | null>(null);

  readonly previous = output<void>();
  readonly next = output<void>();
  readonly searched = output<string>();
  readonly createRequested = output<void>();

  protected readonly viewOptions: ButtonGroupOption[] = [
    { id: 'hour', label: 'Stunde' },
    { id: 'day', label: 'Tag' },
    { id: 'week', label: 'Woche' },
    { id: 'month', label: 'Monat' },
  ];

  protected readonly conflictVariant = computed<BadgeVariant>(() => 
    this.conflictCount() > 0 ? 'conflict' : 'success',
  );

  protected readonly conflictLabel = computed(() => {
    const count = this.conflictCount();
    return count === 1 ? '1 Konflikt' : `${count} Konflikte`;
  });
}
