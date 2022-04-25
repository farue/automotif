import dayjs from 'dayjs/esm';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';

export interface ITimesheetTimer {
  id?: number;
  start?: dayjs.Dayjs;
  pauseStart?: dayjs.Dayjs | null;
  pause?: number | null;
  timesheet?: ITimesheet;
}

export class TimesheetTimer implements ITimesheetTimer {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs,
    public pauseStart?: dayjs.Dayjs | null,
    public pause?: number | null,
    public timesheet?: ITimesheet
  ) {}
}

export function getTimesheetTimerIdentifier(timesheetTimer: ITimesheetTimer): number | undefined {
  return timesheetTimer.id;
}
