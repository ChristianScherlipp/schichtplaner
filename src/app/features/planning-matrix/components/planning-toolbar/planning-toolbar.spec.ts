import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanningToolbar } from './planning-toolbar';

describe('PlanningToolbar', () => {
  let component: PlanningToolbar;
  let fixture: ComponentFixture<PlanningToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningToolbar],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanningToolbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
