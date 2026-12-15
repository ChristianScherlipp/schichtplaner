import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tooltip } from './tooltip';

@Component({
  imports: [Tooltip],
  template: `<button appTooltip="Hilfetext">Test</button>`,
})

class TestHost {}

describe('Tooltip', () => {
  let fixture: ComponentFixture<TestHost>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHost] }).compileComponents();
    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button');
  });

  it('shows the tooltip on mouseenter', async () => {
    button.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.querySelector('[role="tooltip"]')?.textContent).toContain('Hilfetext');
  });

  it('sets aria-describedby while open', () => {
    button.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    expect(button.getAttribute('aria-describedby')).not.toBeNull();
  });

  it('closes on escape', async () => {
    button.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });
});
