import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppShell } from './app-shell';

describe('AppShell', () => {
  let fixture: ComponentFixture<AppShell>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AppShell);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders the navigation and the routed page content', () => {
    expect(element.querySelector('app-main-nav')).not.toBeNull();
    expect(element.querySelector('main router-outlet')).not.toBeNull();
  });

  it('passes its initials to the top bar', () => {
    const avatar = element.querySelector('.top-bar__avatar');
    expect(avatar?.textContent).toContain(fixture.componentInstance.initials);
  });
});
