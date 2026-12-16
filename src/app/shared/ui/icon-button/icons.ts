export const ICON_FILES = {
    bell: 'header/bell.svg',
    close: 'actions/close.svg',
    delete: 'actions/delete.svg',
    dropdown: 'actions/arrow_drop_down.svg',
    next: 'actions/chevron_forward.svg',
    previous: 'actions/chevron_backward.svg',
    calendar: 'nav_bar/calendar.svg',
    dashboard: 'nav_bar/dashboard.svg',
    factory: 'nav_bar/factory.svg',
    person: 'nav_bar/person.svg',
    report: 'nav_bar/report.svg',
    settings: 'nav_bar/settings.svg',
    warning: 'nav_bar/warning.svg',
} as const;

export type IconName = keyof typeof ICON_FILES;