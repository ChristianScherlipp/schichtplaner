import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimelineHeader } from './timeline-header';

describe('TimelineHeader', () => {
  let fixture: ComponentFixture<TimelineHeader>;
  let element: HTMLElement;

  const texts = (selector: string): (string | undefined)[] =>
    Array.from(element.querySelectorAll(selector), (node) => node.textContent?.trim());

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TimelineHeader] }).compileComponents();
    fixture = TestBed.createComponent(TimelineHeader);
    fixture.componentRef.setInput('start', new Date(2026, 11, 31).getTime());
    fixture.componentRef.setInput('dayCount', 2);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('labels each day across the turn of the year', () => {
    expect(texts('.timeline-header__date')).toEqual(['Do 31.12.', 'Fr 01.01.']);
  });

  it('gives each day the width of 24 hours', () => {
    const day = element.querySelector<HTMLElement>('.timeline-header__day');
    expect(day?.style.width).toBe('480px');
  });

  it('shows the hours in steps of four', () => {
    expect(texts('.timeline-header__hour').slice(0, 6)).toEqual([
      '00',
      '04',
      '08',
      '12',
      '16',
      '20',
    ]);
  });
});
