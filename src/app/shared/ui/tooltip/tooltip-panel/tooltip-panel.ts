import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, computed, input } from '@angular/core';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-tooltip-panel',
  styleUrl: './tooltip-panel.scss',
  templateUrl: './tooltip-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipPanel {
  readonly id = input.required<string>();
  readonly content = input.required<string | TemplateRef<unknown>>();
  protected readonly isText = computed(() => typeof this.content() === 'string');
  protected readonly template = computed(() => {
    const content = this.content();
    return typeof content === 'string' ? null : content;
  });
}
