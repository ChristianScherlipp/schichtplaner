import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CapacityRow } from './capacity-row';

describe('CapacityRow', () => {
  let component: CapacityRow;
  let fixture: ComponentFixture<CapacityRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapacityRow],
    }).compileComponents();

    fixture = TestBed.createComponent(CapacityRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
