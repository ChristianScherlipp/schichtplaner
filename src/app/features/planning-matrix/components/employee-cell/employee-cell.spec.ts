import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeCell } from './employee-cell';

describe('EmployeeCell', () => {
  let fixture: ComponentFixture<EmployeeCell>;
  let element: HTMLElement;

  const text = (selector: string): string | undefined =>
    element.querySelector(selector)?.textContent?.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EmployeeCell] }).compileComponents();
    fixture = TestBed.createComponent(EmployeeCell);
    fixture.componentRef.setInput('name', 'A. Becker');
    fixture.componentRef.setInput('qualifications', 'Presse P2');
    fixture.componentRef.setInput('hours', 38.5);
    fixture.componentRef.setInput('balance', 1.5);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('formats hours and balance in German', () => {
    expect(text('.employee-cell__hours')).toBe('38,5 h');
    expect(text('.employee-cell__balance')).toBe('+1,5');
  });

  it('offers the full qualifications as title', () => {
    expect(element.querySelector('.employee-cell__qualifications')?.getAttribute('title')).toBe(
      'Presse P2',
    );
  });
});
