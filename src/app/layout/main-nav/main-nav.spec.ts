import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainNav } from './main-nav';
import { provideRouter, Router } from '@angular/router';

describe('MainNav', () => {
  let fixture: ComponentFixture<MainNav>;
  let element: HTMLElement;

  const click = (href: string): void => {
    element.querySelector<HTMLElement>(`a[href="${href}"]`)?.click();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainNav],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
    fixture = TestBed.createComponent(MainNav);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders one entry per top-level item', () => {
    expect(element.querySelectorAll('.main-nav__list > li').length).toBe(7);
  });

  it('keeps the submenu closed at the start', () => {
    expect(element.querySelector('.main-nav__children')).toBeNull();
  });

  it('opens the submenu when the group item is clicked', async () => {
    click('/schedule');
    await fixture.whenStable();
    expect(element.querySelector('.main-nav__children')).not.toBeNull();
    expect(element.querySelector('a[href="/schedule"]')?.getAttribute('aria-expanded')).toBe(
      'true',
    );
  });

  it('closes the submenu when another item is clicked', async () => {
    click('/schedule');
    await fixture.whenStable();
    expect(element.querySelector('.main-nav__children')).not.toBeNull();
    click('/employees');
    await fixture.whenStable();
    expect(element.querySelector('.main-nav__children')).toBeNull();
  });

  it('opens the submenu when the page is entered directly', async () => {
    await TestBed.inject(Router).navigateByUrl('/schedule/week');
    await fixture.whenStable();
    expect(element.querySelector('.main-nav__children')).not.toBeNull();
  });

  it('keeps the submenu closed for a similar looking address', async () => {
    await TestBed.inject(Router).navigateByUrl('/schedule-archive');
    await fixture.whenStable();
    expect(element.querySelector('.main-nav__children')).toBeNull();
  });
});
