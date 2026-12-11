//  Station, nötige Qualifikation, Bedarf
export interface Station {
    id: string;
    name: string;
    requiredQualificationId: string;
    demand: number;
}