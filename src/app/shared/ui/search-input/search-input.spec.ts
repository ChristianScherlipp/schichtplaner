import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { SearchInput } from './search-input';

describe('SearchInput', () => {
  let fixture: ComponentFixture<SearchInput>;
  let field: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SearchInput] }).compileComponents();
    fixture = TestBed.createComponent(SearchInput);
    fixture.componentRef.setInput('ariaLabel', 'Mitarbeiter suchen');
    await fixture.whenStable();
    field = fixture.nativeElement.querySelector('input');
  });

  async function type(value: string): Promise<void> {
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('emits the trimmed text on Enter', async () => {
    const spy = vi.fn();
    fixture.componentInstance.searched.subscribe(spy);

    await type('  Meier ');
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(spy).toHaveBeenCalledWith('Meier');
  });

  it('shows the trash button only when there is text', async () => {
    const selector = 'app-icon-button';
    expect(fixture.nativeElement.querySelector(selector)).toBeNull();

    await type('Meier');

    expect(fixture.nativeElement.querySelector(selector)).not.toBeNull();
  });

  it('clears the field and emits an empty string', async () => {
    const spy = vi.fn();
    fixture.componentInstance.searched.subscribe(spy);
    await type('Meier');

    fixture.nativeElement.querySelector('app-icon-button button').click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(field.value).toBe('');
    expect(spy).toHaveBeenCalledWith('');
  });
});
