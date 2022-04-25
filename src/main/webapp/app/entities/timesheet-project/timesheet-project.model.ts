import dayjs from 'dayjs/esm';
import { ITenant } from 'app/entities/tenant/tenant.model';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';

export interface ITimesheetProject {
  id?: number;
  name?: string;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  owner?: ITenant;
  tasks?: ITimesheetTask[] | null;
}

export class TimesheetProject implements ITimesheetProject {
  constructor(
    public id?: number,
    public name?: string,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public owner?: ITenant,
    public tasks?: ITimesheetTask[] | null
  ) {}
}

export function getTimesheetProjectIdentifier(timesheetProject: ITimesheetProject): number | undefined {
  return timesheetProject.id;
}
