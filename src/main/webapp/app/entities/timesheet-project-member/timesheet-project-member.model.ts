import dayjs from 'dayjs/esm';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';

export interface ITimesheetProjectMember {
  id?: number;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  project?: ITimesheetProject;
  timesheet?: ITimesheet;
}

export class TimesheetProjectMember implements ITimesheetProjectMember {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public project?: ITimesheetProject,
    public timesheet?: ITimesheet
  ) {}
}

export function getTimesheetProjectMemberIdentifier(timesheetProjectMember: ITimesheetProjectMember): number | undefined {
  return timesheetProjectMember.id;
}
