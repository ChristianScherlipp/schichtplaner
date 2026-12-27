import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from './button';

describe('Button', () => {
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Button] }).compileComponents();
    fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Speichern');
    fixture.detectChanges();
  });

  it('shows the label', () => {
    expect(fixture.nativeElement.querySelector('button').textContent.trim()).toBe('Speichern');
  });

  it('emits clicked on click', () => {
    let count = 0;
    fixture.componentInstance.clicked.subscribe(() => count++);
    fixture.nativeElement.querySelector('button').click();

    expect(count).toBe(1);
  });

  it('does not emit clicked when disabled', () => {
    let count = 0;
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    fixture.componentInstance.clicked.subscribe(() => count++);
    fixture.nativeElement.querySelector('button').click();

    expect(count).toBe(0);
  });
});
