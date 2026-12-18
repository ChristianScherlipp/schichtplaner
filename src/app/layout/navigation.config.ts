import { IconName } from "../shared/ui/icon-button/icons";

// menu items and submenu
export interface NavigationItem {
    label: string;
    icon?: IconName;
    route: string;
    children?: NavigationItem[];
}

export const NAVIGATION: NavigationItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    {
        label: 'Schichtplan',
        icon: 'calendar',
        route: '/schedule',
        children: [
            { label: 'Wochenplan', route: '/schedule/week' },
            { label: 'Abwesenheiten', route: '/schedule/absences' }
        ],
    },
    { label: 'Mitarbeiter', icon: 'person', route: '/employees' },
    { label: 'Stationen', icon: 'factory', route: '/stations' },
    { label: 'Konflikte', icon: 'warning', route: '/conflicts' },
    { label: 'Berichte', icon: 'report', route: '/reports' },
    { label: 'Einstellungen', icon: 'settings', route: '/settings' },
];