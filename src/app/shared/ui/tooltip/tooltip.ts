import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  Directive,
  ElementRef,
  OnDestroy,
  TemplateRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { TooltipPanel } from './tooltip-panel/tooltip-panel';

const GAP = 8;
const HIDE_DELAY_MS = 150;

const POSITIONS: ConnectedPosition[] = [
  { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: GAP },
  { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -GAP },
  { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: GAP },
  { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -GAP },
];

let nextId = 0;

@Directive({
  selector: '[appTooltip]',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'scheduleHide()',
    '(focusin)': 'show()',
    '(focusout)': 'hide()',
    '(keydown.escape)': 'hide()',
    '[attr.aria-describedby]': 'describedBy()',
  },
})
export class Tooltip implements OnDestroy {
  readonly appTooltip = input.required<string | TemplateRef<unknown>>();
  protected readonly describedBy = signal<string | null>(null);
  private readonly overlay = inject(Overlay);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly tooltipId = `app-tooltip-${nextId++}`;
  private overlayRef: OverlayRef | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  protected show(): void {
    this.cancelHide();
    if (this.overlayRef) {
      return;
    }
    this.overlayRef = this.createOverlay();
    const panel = this.overlayRef.attach(new ComponentPortal(TooltipPanel));
    panel.setInput('id', this.tooltipId);
    panel.setInput('content', this.appTooltip());
    this.describedBy.set(this.tooltipId);
    this.keepOpenWhileHovered(this.overlayRef);
  }

  protected hide(): void {
    this.cancelHide();
    this.overlayRef?.dispose();
    this.overlayRef = null;
    this.describedBy.set(null);
  }

  protected scheduleHide(): void {
    this.cancelHide();
    this.hideTimer = setTimeout(() => this.hide(), HIDE_DELAY_MS);
  }

  ngOnDestroy(): void {
    this.hide();
  }

  private createOverlay(): OverlayRef {
    return this.overlay.create({
      positionStrategy: this.overlay
        .position()
        .flexibleConnectedTo(this.host.nativeElement)
        .withPositions(POSITIONS),
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });
  }

  private cancelHide(): void {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }

  private keepOpenWhileHovered(ref: OverlayRef): void {
    ref.overlayElement.addEventListener('mouseenter', () => this.cancelHide());
    ref.overlayElement.addEventListener('mouseleave', () => this.scheduleHide());
  }
}
