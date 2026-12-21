import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavItem } from './nav-item';
import { provideRouter, Router } from '@angular/router';

describe('NavItem', () => {
  let fixture: ComponentFixture<NavItem>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavItem],
      providers: [provideRouter([{ path: 'dashboard', children: [] }])],
    }).compileComponents();
    fixture = TestBed.createComponent(NavItem);
    fixture.componentRef.setInput('label', 'Dashboard');
    fixture.componentRef.setInput('route', '/dashboard');
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the label', () => {
    expect(element.textContent).toContain('Dashboard');
  });

  it('renders the icon only when an icon is set', async () => {
    expect(element.querySelector('.nav-item__icon')).toBeNull();
    fixture.componentRef.setInput('icon', 'dashboard');
    await fixture.whenStable();
    expect(element.querySelector('.nav-item__icon')).not.toBeNull();
  });

  it('links to the given route', () => {
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/dashboard');
  });

  it('marks the link as active on the current route', async () => {
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    await fixture.whenStable();
    const link = element.querySelector('a');
    expect(link?.classList.contains('nav-item--active')).toBe(true);
    expect(link?.getAttribute('aria-current')).toBe('page');
  });

  it('marks the link as child only when asked', async () => {
    expect(element.querySelector('a')?.classList.contains('nav-item--child')).toBe(false);
    fixture.componentRef.setInput('child', true);
    await fixture.whenStable();
    expect(element.querySelector('a')?.classList.contains('nav-item--child')).toBe(true);
  });

  it('uses the child active class instead of the default one', async () => {
    fixture.componentRef.setInput('child', true);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    await fixture.whenStable();
    const classes = element.querySelector('a')?.classList;
    expect(classes?.contains('nav-item--child-active')).toBe(true);
    expect(classes?.contains('nav-item--active')).toBe(false);
  });
});
