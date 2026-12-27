import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeSidebar } from './employee-sidebar';

describe('EmployeeSidebar', () => {
  let fixture: ComponentFixture<EmployeeSidebar>;
  let element: HTMLElement;

  const rows = [
    { id: 'e-0', name: 'A. Becker', qualifications: 'Presse P2', hours: 38.5, balance: 1.5 },
    { id: 'e-1', name: 'B. Yilmaz', qualifications: 'CNC F1', hours: 37, balance: -3 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EmployeeSidebar] }).compileComponents();
    fixture = TestBed.createComponent(EmployeeSidebar);
    fixture.componentRef.setInput('rows', rows);
    fixture.componentRef.setInput('total', 214);
    fixture.componentRef.setInput('shown', 2);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows visible and total count in the title', () => {
    expect(element.querySelector('.employee-sidebar__title')?.textContent?.trim()).toBe(
      'Mitarbeiter (2 von 214)',
    );
  });

  it('renders one cell per row', () => {
    expect(element.querySelectorAll('app-employee-cell').length).toBe(2);
  });

  it('passes each row to its cell', () => {
    const names = element.querySelectorAll('.employee-cell__name');
    expect(names[1]?.textContent?.trim()).toBe('B. Yilmaz');
  });
});
