import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShiftBlock } from './shift-block';

describe('ShiftBlock', () => {
  let fixture: ComponentFixture<ShiftBlock>;

  const bar = (): HTMLElement => fixture.nativeElement.querySelector('.shift-block');

  beforeEach(async () => {
    fixture = TestBed.createComponent(ShiftBlock);
    fixture.componentRef.setInput('gridStart', new Date(2026, 11, 7).getTime());
    fixture.componentRef.setInput('start', new Date(2026, 11, 7, 5, 45).getTime());
    fixture.componentRef.setInput('end', new Date(2026, 11, 7, 14, 15).getTime());
    await fixture.whenStable();
  });

  it('positions the bar by its times', () => {
    expect(bar().style.left).toBe('115px');
    expect(bar().style.width).toBe('170px');
  });

  it('marks the shift kind', () => {
    expect(bar().classList).toContain('shift-block--early');
  });

  it('shows name and times', () => {
    expect(bar().textContent?.trim()).toBe('Früh 05:45–14:15');
  });

  it('handles a night shift across midnight', async () => {
    fixture.componentRef.setInput('start', new Date(2026, 11, 7, 21, 45).getTime());
    fixture.componentRef.setInput('end', new Date(2026, 11, 8, 6, 15).getTime());
    await fixture.whenStable();

    expect(bar().style.width).toBe('170px');
    expect(bar().classList).toContain('shift-block--night');
  });

  it('warns about a missing qualification', async () => {
    fixture.componentRef.setInput('missing', 'CNC F1');
    await fixture.whenStable();

    expect(bar().classList).toContain('shift-block--unqualified');
    expect(bar().textContent?.trim()).toBe('Früh CNC F1 fehlt');
  });

});
