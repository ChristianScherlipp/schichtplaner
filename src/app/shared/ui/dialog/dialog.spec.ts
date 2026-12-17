import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dialog } from './dialog';

describe('Dialog', () => {
  let fixture: ComponentFixture<Dialog>;
  let dialog: HTMLDialogElement;

  beforeAll(() => {
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement): void {
        this.setAttribute('open', '');
      };
      HTMLDialogElement.prototype.close = function (this: HTMLDialogElement): void {
        this.removeAttribute('open');
      };
    }
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Dialog] }).compileComponents();
    fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('heading', 'Schicht anlegen');
    await fixture.whenStable();
    dialog = fixture.nativeElement.querySelector('dialog');
  });

  it('shows the heading', () => {
    expect(fixture.nativeElement.querySelector('h2').textContent).toContain('Schicht anlegen');
  });

  it('opens the native dialog when open is set to true', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();

    expect(dialog.open).toBe(true);
  });

  it('closes the dialog and resets open when the close button is clicked', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();

    fixture.nativeElement.querySelector('app-icon-button button').click();
    await fixture.whenStable();

    expect(fixture.componentInstance.open()).toBe(false);
    expect(dialog.open).toBe(false);
  });

  it('resets open when the browser closes the dialog itself', async () => {
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();

    dialog.dispatchEvent(new Event('close'));

    expect(fixture.componentInstance.open()).toBe(false);
  });
});
