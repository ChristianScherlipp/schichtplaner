import { Conflict, ConflictType } from '../../../../core/models/conflict.model';
import { Employee } from '../../../../core/models/employee.model';
import { Shift } from '../../../../core/models/shift.model';
import { ConflictEntry } from './conflict-panel';

const RULE_LABELS: Record<ConflictType, string> = {
    'rest-time': 'Ruhezeit unterschritten',
    qualification: 'Qualifikation fehlt',
    overlap: 'Überschneidung',
    'max-hours': 'Höchstarbeitszeit überschritten',
};

const DATE_FORMAT = new Intl.DateTimeFormat('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
});

export function toConflictEntries(
    conflicts: Conflict[],
    shifts: Shift[],
    employees: Employee[],
): ConflictEntry[] {
    return conflicts.map((conflict) => {
        const shift = shifts.find((s) => s.id === conflict.shiftIds[0]);
        const employee = employees.find((e) => e.id === conflict.employeeId);
        return {
            id: `${conflict.type}-${conflict.shiftIds.join('-')}`,
            employeeName: employee?.name ?? '',
            ruleLabel: RULE_LABELS[conflict.type],
            time: shift ? DATE_FORMAT.format(shift.start): '',
            shiftId: shift?.id ?? '',
        }
    });
}