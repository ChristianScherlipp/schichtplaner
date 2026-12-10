import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatrixViewport } from './matrix-viewport';

describe('MatrixViewport', () => {
  let component: MatrixViewport;
  let fixture: ComponentFixture<MatrixViewport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrixViewport],
    }).compileComponents();

    fixture = TestBed.createComponent(MatrixViewport);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
