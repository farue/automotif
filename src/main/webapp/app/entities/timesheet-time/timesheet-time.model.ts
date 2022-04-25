import dayjs from 'dayjs/esm';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';

export interface ITimesheetTime {
  id?: number;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  effectiveTime?: number;
  pause?: number;
  description?: string;
  editedFactor?: number | null;
  editedConstant?: number | null;
  timesheet?: ITimesheet;
  project?: ITimesheetProject;
  task?: ITimesheetTask;
}

export class TimesheetTime implements ITimesheetTime {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public effectiveTime?: number,
    public pause?: number,
    public description?: string,
    public editedFactor?: number | null,
    public editedConstant?: number | null,
    public timesheet?: ITimesheet,
    public project?: ITimesheetProject,
    public task?: ITimesheetTask
  ) {}
}

export function getTimesheetTimeIdentifier(timesheetTime: ITimesheetTime): number | undefined {
  return timesheetTime.id;
}
