import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShiftBlock } from './shift-block';

describe('ShiftBlock', () => {
  let component: ShiftBlock;
  let fixture: ComponentFixture<ShiftBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShiftBlock],
    }).compileComponents();

    fixture = TestBed.createComponent(ShiftBlock);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
