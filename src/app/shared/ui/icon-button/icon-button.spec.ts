import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IconButton } from './icon-button';

describe('IconButton', () => {
  let fixture: ComponentFixture<IconButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IconButton] }).compileComponents();
    fixture = TestBed.createComponent(IconButton);
    fixture.componentRef.setInput('icon', 'bell');
    fixture.componentRef.setInput('ariaLabel', 'Benachrichtigungen');
    fixture.detectChanges();
  });

  it('sets the aria-label on the button', () => {
    const button = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toBe('Benachrichtigungen');
  });

  it('emits clicked once on click', () => {
    const spy = vi.fn();
    fixture.componentInstance.clicked.subscribe(spy);
    fixture.nativeElement.querySelector('button').click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('does not emit when disabled', () => {
    const spy = vi.fn();
    fixture.componentInstance.clicked.subscribe(spy);
    fixture.componentRef.setInput('disabled', 'true');
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button').click();
    expect(spy).not.toHaveBeenCalled();
  });
});
