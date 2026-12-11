//  Hier in models kommt nut Typescript 
// hier  Art, Schichten, Meldung
export type ConflictType = 'rest-time' | 'qualification' | 'overlap' | 'max-hours';

export interface Conflict {
    type: ConflictType;
    shiftIds: string[];
    employeeId: string;
    message: string;
}