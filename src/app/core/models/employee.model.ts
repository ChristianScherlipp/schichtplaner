//  Person, Qualifikationen, Soll-Stunden
export interface Employee {
    id: string;
    name: string;
    qualificationIds: string[];
    targetHours: number;
}