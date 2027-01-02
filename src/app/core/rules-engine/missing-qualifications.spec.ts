import { toMissingQualifications } from './missing-qualifications';

const shifts = [{ id: 'a', employeeId: 'e', stationId: 'st', start: 0, end: 1 }];
const stations = [{ id: 'st', name: 'Fräse', requiredQualificationId: 'q', demand: 1 }];
const qualifications = [{ id: 'q', name: 'CNC F1' }];

describe('toMissingQualifications', () => {
  it('names the qualification the station requires', () => {
    const conflict = {
      type: 'qualification' as const,
      shiftIds: ['a'],
      employeeId: 'e',
      message: '',
    };
    const names = toMissingQualifications([conflict], shifts, stations, qualifications);
    expect(names.get('a')).toBe('CNC F1');
  });
});
