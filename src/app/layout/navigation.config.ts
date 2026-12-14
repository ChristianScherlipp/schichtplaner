// menu items and submenu
export interface NavItem {
    label: string;
    icon: string;
    route: string;
    children?: NavItem[];
}

export const NAVIGATION: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    {
        label: 'Schichtplan',
        icon: 'calendar',
        route:'/schedule',
        children: [
            { label: 'Wochenplan', icon: '', route: '/schedule/week' },
            { label: 'Abwesenheiten', icon: '', route: '/schedule/absences' }
        ],
    },
    { label: 'Mitarbeiter', icon: 'person', route: '/employees' },
    { label: 'Stationen', icon: 'factory', route: '/stations' },
    { label: 'Konflikte', icon: 'warning', route: '/conflicts' },
    { label: 'Berichte', icon: 'report', route: '/reports' },
    { label: 'Einstellungen', icon: 'settings', route: '/settings' },
]