//  Schicht: wer, wo, Start, Ende
export interface Shift {
    id: string;
    employeeId: string;
    stationId: string;
    // milliseconds since epoch
    start: number;
    end: number;
}