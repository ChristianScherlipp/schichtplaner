import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TooltipPanel } from './tooltip-panel';

describe('TooltipPanel', () => {
  let fixture: ComponentFixture<TooltipPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TooltipPanel] }).compileComponents();
    fixture = TestBed.createComponent(TooltipPanel);
    fixture.componentRef.setInput('id', 'tip-1');
    fixture.componentRef.setInput('content', 'Benachrichtigungen');
    fixture.detectChanges();
  });

  it('shows text content', () => {
    const panel = fixture.nativeElement.querySelector('.tooltip-panel');
    expect(panel.textContent).toContain('Benachrichtigungen');
  });

  it('has role tooltip and the given id', () => {
    const panel = fixture.nativeElement.querySelector('.tooltip-panel');
    expect(panel.getAttribute('role')).toBe('tooltip');
    expect(panel.id).toBe('tip-1');
  });
});
