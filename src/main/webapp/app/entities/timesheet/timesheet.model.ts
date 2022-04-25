import { ITenant } from 'app/entities/tenant/tenant.model';

export interface ITimesheet {
  id?: number;
  enabled?: boolean;
  member?: ITenant;
}

export class Timesheet implements ITimesheet {
  constructor(public id?: number, public enabled?: boolean, public member?: ITenant) {
    this.enabled = this.enabled ?? false;
  }
}

export function getTimesheetIdentifier(timesheet: ITimesheet): number | undefined {
  return timesheet.id;
}
