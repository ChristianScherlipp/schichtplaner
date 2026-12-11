//  Person, Qualifikationen, Soll-Stunden
export interface Employee {
    id: string;
    name: string;
    qualificatioIds: string[];
    targetHours: number;
}