import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Badge } from './badge';

describe('Badge', () => {
  let component: Badge;
  let fixture: ComponentFixture<Badge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Badge] }).compileComponents();
    fixture = TestBed.createComponent(Badge);
    fixture.componentRef.setInput('label', 'Entwurf');
    fixture.detectChanges();
  });

  it('shows the label', () => {
    const badge = fixture.nativeElement.querySelector('.badge');
    expect(badge.textContent).toContain('Entwurf');
  });

  it('uses the neutral variant by default', () => {
    const badge = fixture.nativeElement.querySelector('.badge');
    expect(badge.classList.contains('badge--neutral')).toBe(true);
  });

  it('applies the variant class', () => {
    fixture.componentRef.setInput('variant', 'conflict');
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.badge');
    expect(badge.classList.contains('badge--conflict')).toBe(true);
  });
});
