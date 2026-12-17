import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dropdown } from './dropdown';

const OPTIONS = [
  { id: 'a', label: 'Station A' },
  { id: 'b', label: 'Station B' },
];

describe('Dropdown', () => {
  let fixture: ComponentFixture<Dropdown>;
  let trigger: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Dropdown] }).compileComponents();
    fixture = TestBed.createComponent(Dropdown);
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.componentRef.setInput('ariaLabel', 'Station');
    await fixture.whenStable();
    trigger = fixture.nativeElement.querySelector('button');
  });

  async function press(key: string): Promise<void> {
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key }));
    await fixture.whenStable();
  }

  it('shows the all label when nothing is selected', () => {
    expect(trigger.textContent).toContain('Alle');
  });

  it('stores the all label when nothing is selected', async () => {
    trigger.click();
    await fixture.whenStable();

    fixture.nativeElement.querySelectorAll('li')[1].click();
    await fixture.whenStable();

    expect(fixture.componentInstance.selected()).toBe('a');
    expect(fixture.nativeElement.querySelector('ul')).toBeNull();
  });

  it('selects an entry with the keyboard', async () => {
    await press('ArrowDown');
    await press('ArrowDown');
    await press('Enter');

    expect(fixture.componentInstance.selected()).toBe('a');
  });

  it('closes on Escape without changing the selection', async () => {
    await press('ArrowDown');
    await press('Escape');

    expect(fixture.nativeElement.querySelector('ul')).toBeNull();
    expect(fixture.componentInstance.selected()).toBe(null);
  });
});
