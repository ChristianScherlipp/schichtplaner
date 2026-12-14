import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonGroup } from './button-group';

describe('ButtonGroup', () => {
    let fixture: ComponentFixture<ButtonGroup>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [ButtonGroup] }).compileComponents();
        fixture = TestBed.createComponent(ButtonGroup);
        fixture.componentRef.setInput('options', [
            { id: 'day', label: 'Tag' },
            { id: 'week', label: 'Woche' },
        ]);
        fixture.componentRef.setInput('ariaLabel', 'Zoomstufe');
        fixture.componentRef.setInput('selected', 'week');
        fixture.detectChanges();
    });

    it('renders one button per option', () => {
        const buttons = fixture.nativeElement.querySelectorAll('button');
        expect(buttons.length).toBe(2);
    });

    it('marks only the selected option as pressed', () => {
        const buttons = fixture.nativeElement.querySelectorAll('button');
        expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
        expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
    });

    it('updates selected on click', () => {
        fixture.nativeElement.querySelectorAll('button')[0].click();
        expect(fixture.componentInstance.selected()).toBe('day');
    });
});

