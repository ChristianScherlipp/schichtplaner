import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ConflictEntry, ConflictPanel } from './conflict-panel';

const ENTRIES: ConflictEntry[] = [
  { id: 'c1', employeeName: 'Test Eins', ruleLabel: 'Ruhezeit', time: 'Mo, 22:15', shiftId: 's1' },
  {
    id: 'c2',
    employeeName: 'Test Zwei',
    ruleLabel: 'Überschneidung',
    time: 'Di, 05:45',
    shiftId: 's2',
  },
];

describe('ConflictPanel', () => {
  let fixture: ComponentFixture<ConflictPanel>;

  async function render(entries: ConflictEntry[]): Promise<void> {
    fixture.componentRef.setInput('conflicts', entries);
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ConflictPanel] }).compileComponents();
    fixture = TestBed.createComponent(ConflictPanel);
  });

  it('shows one button per conflict and the count', async () => {
    await render(ENTRIES);

    expect(fixture.nativeElement.querySelectorAll('.conflict-panel__item').length).toBe(2);
    expect(fixture.nativeElement.querySelector('app-badge').textContent).toContain('2');
  });

  it('shows a message instead of the list when there are no conflicts', async () => {
    await render([]);

    expect(fixture.nativeElement.querySelector('ul')).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain(
      'Keine Konflikte',
    );
  });

  it('emits the shift id when an entry is clicked', async () => {
    const spy = vi.fn();
    fixture.componentInstance.shiftSelected.subscribe(spy);
    await render(ENTRIES);

    fixture.nativeElement.querySelectorAll('button')[1].click();

    expect(spy).toHaveBeenCalledWith('s2');
  });
});
