import { Routes } from '@angular/router';
import { Placeholder } from './features/placeholder/placeholder';
import { PlanningMatrix } from './features/planning-matrix/planning-matrix';
import { AppShell } from './layout/app-shell/app-shell';

export const routes: Routes = [
    {
        path: '',
        component: AppShell,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: Placeholder },
            { path: 'schedule', redirectTo: 'schedule/week', pathMatch: 'full' },
            { path: 'schedule/week', component: PlanningMatrix },
            { path: 'schedule/absences', component: Placeholder },
            { path: 'employees', component: Placeholder },
            { path: 'stations', component: Placeholder },
            { path: 'conflicts', component: Placeholder },
            { path: 'reports', component: Placeholder },
            { path: 'settings', component: Placeholder },
            // redirect unknown URLs to the dashboard
            { path: '**', redirectTo: 'dashboard' },
        ],
    },
];