import { TestBed } from '@angular/core/testing';
import { RestGap } from './rest-gap';

describe('RestGap', () => {
  it('spans the time between two shifts', async () => {
    const fixture = TestBed.createComponent(RestGap);
    fixture.componentRef.setInput('gridStart', new Date(2026, 11, 7).getTime());
    fixture.componentRef.setInput('start', new Date(2026, 11, 7, 22, 15).getTime());
    fixture.componentRef.setInput('end', new Date(2026, 11, 8, 5, 45).getTime());
    await fixture.whenStable();

    const gap = fixture.nativeElement.querySelector('.rest-gap');
    expect(gap.style.left).toBe('445px');
    expect(gap.style.width).toBe('150px');
    expect(gap.textContent.trim()).toBe('7,5 h');
  });
});
