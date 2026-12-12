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
    { label: 'Mitarbeiter', icon: 'employee', route: '/employees' },
    { label: 'Stationen', icon: 'station', route: '/stations' },
    { label: 'Konflikte', icon: 'conflict', route: '/conflicts' },
    { label: 'Berichte', icon: 'repoprt', route: '/reports' },
    { label: 'Einstellungen', icon: 'setting', route: '/settings' },
]