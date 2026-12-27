import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Toast } from './toast';
import { ToastService } from './toast.service';

describe('Toast', () => {
  let fixture: ComponentFixture<Toast>;
  let service: ToastService;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({ imports: [Toast] }).compileComponents();
    service = TestBed.inject(ToastService);
    fixture = TestBed.createComponent(Toast);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders one toast per message', () => {
    service.show('A');
    service.show('B');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(2);
  });

  it('uses role alert only for conflicts', () => {
    service.show('info');
    service.show('Konflikt', 'conflict');
    fixture.detectChanges();
    const toasts = fixture.nativeElement.querySelectorAll('.toast');
    expect(toasts[0].getAttribute('role')).toBe('status');
    expect(toasts[1].getAttribute('role')).toBe('alert');
  });

  it('removes a toast when the close button is clicked', () => {
    service.show('A');
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.toast button').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);
  });
});
