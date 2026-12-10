import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeCell } from './employee-cell';

describe('EmployeeCell', () => {
  let component: EmployeeCell;
  let fixture: ComponentFixture<EmployeeCell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCell],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeCell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
