import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConflictPanel } from './conflict-panel';

describe('ConflictPanel', () => {
  let component: ConflictPanel;
  let fixture: ComponentFixture<ConflictPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConflictPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(ConflictPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
