import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatrixRow } from './matrix-row';

describe('MatrixRow', () => {
  let component: MatrixRow;
  let fixture: ComponentFixture<MatrixRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrixRow],
    }).compileComponents();

    fixture = TestBed.createComponent(MatrixRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
