import { patchState, signalStore, type, withHooks } from '@ngrx/signals';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import { Employee } from '../../core/models/employee.model';
import { Shift } from '../../core/models/shift.model';
import { createEmployees, createShifts } from '../mock/mock-data.generator';

const EMPLOYEE_COUNT = 214;
const DAY_COUNT = 7;

export const ScheduleStore = signalStore(
  { providedIn: 'root' },
  withEntities({ entity: type<Employee>(), collection: 'employee' }),
  withEntities({ entity: type<Shift>(), collection: 'shift' }),
  withHooks({
    onInit(store) {
      patchState(
        store,
        setAllEntities(createEmployees(EMPLOYEE_COUNT), { collection: 'employee' }),
        setAllEntities(createShifts(EMPLOYEE_COUNT, DAY_COUNT), { collection: 'shift' }),
      );
    },
  }),
);
