import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service'


describe('ToastService', () => {
    let service: ToastService;

    beforeEach(() => {
        vi.useFakeTimers();
        service = TestBed.inject(ToastService);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('adds a toast with the info variant by default', () => {
        service.show('Gespeichert');
        expect(service.toasts().length).toBe(1);
        expect(service.toasts()[0].variant).toBe('info')
    })

    it('removes only the dismissed toast', () => {
        service.show('A');
        service.show('B');
        service.dismiss(service.toasts()[1].id);
        expect(service.toasts().map((toast) => toast.text)).toEqual(['A']);
    });

    it('removes a toast after 5 seconds', () => {
        service.show('Gespeichert');
        vi.advanceTimersByTime(4999);
        expect(service.toasts().length).toBe(1);
        vi.advanceTimersByTime(1);
        expect(service.toasts().length).toBe(0);
    })
});