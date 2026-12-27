import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanningToolbar } from './planning-toolbar';

describe('PlanningToolbar', () => {
  let fixture: ComponentFixture<PlanningToolbar>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [PlanningToolbar] }).compileComponents();
    fixture = TestBed.createComponent(PlanningToolbar);
    fixture.componentRef.setInput('rangeLabel', 'KW 51, 14. bis 20. Dezember');
    fixture.componentRef.setInput('stations', []);
    fixture.componentRef.setInput('conflictCount', 2);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the range label', () => {
    const label = element.querySelector('.planning-toolbar__range-label');
    expect(label?.textContent).toContain('KW 51, 14. bis 20. Dezember');
  });

  it('emits previous and next', () => {
    const previous = vi.fn();
    const next = vi.fn();
    fixture.componentInstance.previous.subscribe(previous);
    fixture.componentInstance.next.subscribe(next);
    (element.querySelector('[aria-label="Zeitraum zurück"]') as HTMLElement).click();
    (element.querySelector('[aria-label="Zeitraum vor"]') as HTMLElement).click();
    expect(previous).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('shoe the conflict count in singular and plural', async () => {
    const text = (): string =>
      element.querySelector('app-badge')?.textContent?.trim() ?? 'undefined';
    expect(text()).toBe('2 Konflikte');
    fixture.componentRef.setInput('conflictCount', 1);
    await fixture.whenStable();
    expect(text()).toBe('1 Konflikt');
  });

  it('emits createRewuested on click of the create button', () => {
    const created = vi.fn();
    fixture.componentInstance.createRequested.subscribe(created);
    (element.querySelector('app-button button') as HTMLButtonElement).click();
    expect(created).toHaveBeenCalledTimes(1);
  });
});
