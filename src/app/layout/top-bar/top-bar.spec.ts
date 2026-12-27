import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopBar } from './top-bar';

describe('TopBar', () => {
  let fixture: ComponentFixture<TopBar>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TopBar] }).compileComponents();
    fixture = TestBed.createComponent(TopBar);
    fixture.componentRef.setInput('initials', 'CS');
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the initials', () => {
    expect(element.querySelector('.top-bar__avatar')?.textContent).toContain('CS');
  });

  it('hides the count and uses the plain bell label when nothing is unread', () => {
    expect(element.querySelector('app-badge')).toBe(null);
    expect(element.querySelector('button')?.getAttribute('aria-label')).toBe('Benachrichtigungen');
  });

  it('shows the count and describes it in the bell label', async () => {
    fixture.componentRef.setInput('unreadCount', 3);
    await fixture.whenStable();
    expect(element.querySelector('app-badge')?.textContent).toContain('3');
    expect(element.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Benachrichtigungen, 3 ungelesen',
    );
  });

  it('emits notificationClicked on click of the bell', () => {
    const clicked = vi.fn();
    fixture.componentInstance.notificationClicked.subscribe(clicked);
    element.querySelector('button')?.click();
    expect(clicked).toHaveBeenCalledTimes(1);
  });
});
