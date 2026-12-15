import { Service, signal } from '@angular/core';

export type ToastVariant = 'info' | 'success' | 'conflict';

export interface ToastMessage {
    id: number;
    text: string;
    variant: ToastVariant;
}

const DISMISS_AFTER_MS = 5000;

@Service()
export class ToastService {
    private nextId = 0;
    private readonly state = signal<ToastMessage[]>([]);
    readonly toasts = this.state.asReadonly();

    show(text: string, variant: ToastVariant = 'info'): void {
        const id = this.nextId++;
        this.state.update((list) => [...list, { id,text, variant }]);
        setTimeout(() => this.dismiss(id), DISMISS_AFTER_MS);
    }

    dismiss(id: number): void {
        this.state.update((list) => list.filter((toast) => toast.id !== id));
    }
}